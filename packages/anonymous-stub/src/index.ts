import {
  createAuthTokenManager,
  createGuestAnonymousSDK,
  createHostAnonymousSDK,
} from "@gbraver-burst-network/anonymous-browser-sdk";

import { GuestPlayer } from "./use-case/guest-player";
import { GuestPlayerRematch } from "./use-case/guest-player-rematch";
import { HostPlayer } from "./use-case/host-player";
import { HostPlayerRematch } from "./use-case/host-player-rematch";
import { UseCase } from "./use-case/use-case";

/** WebSocketシグナルサーバーのURL */
const WS_SIGNAL_SERVER_URL = import.meta.env.VITE_WS_SIGNAL_SERVER_URL || "";
/** 匿名バックエンドREST APIのURL */
const ANONYMOUS_BACKEND_API_URL =
  import.meta.env.VITE_ANONYMOUS_BACKEND_API_URL || "";
/** coturnサーバーのドメイン名 */
const COTURN_DOMAIN_NAME = import.meta.env.VITE_COTURN_DOMAIN_NAME || "";

/**
 * ユースケースセレクターを取得する
 * @returns 取得結果、セレクターが見つからない場合は新規作成したセレクター
 */
const getUseCaseSelector = (): HTMLSelectElement => {
  const foundUseCaseSelector = document.getElementById("use-case-selector");
  return foundUseCaseSelector instanceof HTMLSelectElement
    ? foundUseCaseSelector
    : document.createElement("select");
};

/**
 * ユースケース実行ボタンを取得する
 * @returns 取得結果、ボタンが見つからない場合は新規作成したボタン
 */
const getUseCaseExecuteButton = (): HTMLButtonElement => {
  const foundUseCaseExecuteButton = document.getElementById(
    "use-case-execute-button",
  );
  return foundUseCaseExecuteButton instanceof HTMLButtonElement
    ? foundUseCaseExecuteButton
    : document.createElement("button");
};

/**
 * ルームID入力欄を取得する
 * @returns 取得結果、入力欄が見つからない場合は新規作成した入力欄
 */
const getRoomIDInput = (): HTMLInputElement => {
  const foundRoomIDInput = document.getElementById("room-id");
  return foundRoomIDInput instanceof HTMLInputElement
    ? foundRoomIDInput
    : document.createElement("input");
};

/**
 * エントリポイント
 */
window.onload = () => {
  const authToken = createAuthTokenManager(ANONYMOUS_BACKEND_API_URL);
  const hostSDK = createHostAnonymousSDK({
    wsSignalUrl: WS_SIGNAL_SERVER_URL,
    anonymousBackendApiURL: ANONYMOUS_BACKEND_API_URL,
    coturnDomainName: COTURN_DOMAIN_NAME,
    authToken,
  });
  const guestSDK = createGuestAnonymousSDK({
    wsSignalUrl: WS_SIGNAL_SERVER_URL,
    anonymousBackendApiURL: ANONYMOUS_BACKEND_API_URL,
    coturnDomainName: COTURN_DOMAIN_NAME,
    authToken,
  });
  const useCases: UseCase[] = [
    new HostPlayer(hostSDK),
    new GuestPlayer(guestSDK),
    new HostPlayerRematch(hostSDK),
    new GuestPlayerRematch(guestSDK),
  ];

  const useCaseSelector = getUseCaseSelector();
  const useCaseExecuteButton = getUseCaseExecuteButton();
  const roomIDInput = getRoomIDInput();

  useCases.forEach((v, index) => {
    const item = document.createElement("option");
    item.innerText = v.name();
    item.value = index.toString();
    useCaseSelector.appendChild(item);
  });

  useCaseExecuteButton.addEventListener("click", async (e: Event) => {
    e.preventDefault();
    e.stopPropagation();
    const useCaseIndex = Number(useCaseSelector.value);
    if (isNaN(useCaseIndex)) {
      return;
    }

    const useCase = useCases[useCaseIndex];
    if (!useCase) {
      return;
    }

    useCaseExecuteButton.disabled = true;
    const roomID = roomIDInput.value;
    await useCase.execute({ roomID });
    useCaseExecuteButton.disabled = false;
  });
};
