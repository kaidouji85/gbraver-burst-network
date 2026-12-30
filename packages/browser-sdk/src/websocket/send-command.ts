import type { Command } from "gbraver-burst-core";

import type { SignalContainer } from "../abort-controller/signal-container";
import type { Reject, Resolve } from "../promise/promise";
import type { AcceptCommand } from "../response/accept-command";
import type { BattleEnd } from "../response/battle-end";
import type { BattleProgressed } from "../response/battle-progressed";

import { parseJSON } from "../json/parse";
import { parseAcceptCommand } from "../response/accept-command";
import { parseBattleEnd } from "../response/battle-end";
import { parseBattleProgressed } from "../response/battle-progressed";
import { parseNotReadyBattleProgress } from "../response/not-ready-battle-progress";
import { wait } from "../wait/wait";
import { sendToAPIServer } from "./send-to-api-server";
import { waitUntil } from "./wait-until";

/**
 * コマンドをAPIサーバに送信する
 * バトル進行、バトル終了がサーバが送信されるまで待機して、その内容を返す
 * @param websocket websocketクライアント
 * @param battleID バトルID
 * @param flowID フローID
 * @param command コマンド
 * @param options オプション
 * @returns サーバからのレスポンス
 */
export function sendCommand(
  websocket: WebSocket,
  battleID: string,
  flowID: string,
  command: Command,
  options?: Partial<SignalContainer>,
): Promise<BattleProgressed | BattleEnd> {
  if (options?.signal?.aborted) {
    return Promise.reject(options.signal.reason);
  }

  sendToAPIServer(websocket, {
    action: "send-command",
    battleID,
    flowID,
    command,
  });
  return waitUntil(
    websocket,
    (e: MessageEvent, resolve: Resolve<BattleProgressed | BattleEnd>) => {
      const data = parseJSON(e.data);
      const battleProgressed = parseBattleProgressed(data);

      if (battleProgressed) {
        resolve(battleProgressed);
        return;
      }

      const battleEnd = parseBattleEnd(data);
      if (battleEnd) {
        resolve(battleEnd);
        return;
      }
    },
    options,
  );
}

/**
 * 更新確認ポーリング付きでAPIサーバにコマンド送信を行う
 * @param websocket Websocketクライアント
 * @param battleID バトルID
 * @param flowID フローID
 * @param command コマンド
 * @param options オプション
 * @returns APIサーバからのレスポンス
 */
export async function sendCommandWithPolling(
  websocket: WebSocket,
  battleID: string,
  flowID: string,
  command: Command,
  options?: Partial<SignalContainer>,
): Promise<BattleProgressed | BattleEnd> {
  const { signal } = options ?? {};
  if (signal?.aborted) {
    return Promise.reject(signal.reason);
  }

  sendToAPIServer(websocket, {
    action: "send-command",
    battleID,
    flowID,
    command,
  });
  await waitUntil(
    websocket,
    (e: MessageEvent, resolve: Resolve<AcceptCommand>) => {
      const data = parseJSON(e.data);
      const acceptCommand = parseAcceptCommand(data);
      if (acceptCommand) {
        resolve(acceptCommand);
      }
    },
    options,
  );

  const maxPollingCount = 100;
  const pollingIntervalMilliSec = 3000;
  let pollingCount = 1;
  let lastPollingTime = 0;
  const battleProgressPolling = () => {
    pollingCount++;
    lastPollingTime = Date.now();
    sendToAPIServer(websocket, {
      action: "battle-progress-polling",
      battleID,
      flowID,
    });
  };

  battleProgressPolling();
  return waitUntil(
    websocket,
    async (
      e: MessageEvent,
      resolve: Resolve<BattleProgressed | BattleEnd>,
      reject: Reject,
    ): Promise<void> => {
      try {
        const data = parseJSON(e.data);
        const notReadyBattleProgress = parseNotReadyBattleProgress(data);
        const isOverPollingCount = maxPollingCount <= pollingCount;
        if (notReadyBattleProgress && isOverPollingCount) {
          reject(new Error("max polling count over"));
          return;
        }

        if (notReadyBattleProgress) {
          const pollingTime = Date.now() - lastPollingTime;
          const waitTime = Math.max(pollingIntervalMilliSec - pollingTime, 0);
          await wait(waitTime, options);
          battleProgressPolling();
          return;
        }

        const battleProgressed = parseBattleProgressed(data);
        if (battleProgressed) {
          resolve(battleProgressed);
          return;
        }

        const battleEnd = parseBattleEnd(data);
        if (battleEnd) {
          resolve(battleEnd);
          return;
        }
      } catch (err) {
        reject(err);
      }
    },
    options,
  );
}
