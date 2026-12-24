import {
  ArmdozerIds,
  Armdozers,
  Command,
  EMPTY_PLAYER,
  startGBraverBurst,
} from "gbraver-burst-core";

import { Battle, BattlePlayer } from "../../../../src/core/battle/battle";
import { BattleCommand } from "../../../../src/core/battle/battle-command";
import { progressBattle } from "../../../../src/core/battle/progress-battle";
import { mockUniqUUID } from "../../../mock-unique-uuid";

const { uuidv4 } = vi.hoisted(() => ({
  uuidv4: vi.fn<() => string>(),
}));

vi.mock(import("uuid"), () => ({ v4: uuidv4 }));

/** 攻撃側プレイヤー */
const attacker: BattlePlayer = {
  ...EMPTY_PLAYER,
  playerId: "attacker-player-id",
  userID: "attacker-userid",
  connectionId: "attacker--connection",
  armdozer:
    Armdozers.find((armdozer) => armdozer.id === ArmdozerIds.SHIN_BRAVER) ??
    Armdozers[0],
};

/** 防御側プレイヤー */
const defender: BattlePlayer = {
  ...EMPTY_PLAYER,
  playerId: "defender-player",
  userID: "defender-userid",
  connectionId: "defender-connection",
  armdozer:
    Armdozers.find((armdozer) => armdozer.id === ArmdozerIds.NEO_LANDOZER) ??
    Armdozers[0],
};

/** バトル情報 */
const battle: Battle<BattlePlayer> = {
  battleID: "test-battle",
  flowID: "test-flow",
  players: [defender, attacker],
  poller: defender.userID,
  stateHistory: startGBraverBurst([defender, attacker]).stateHistory(),
};

/**
 * 攻撃側プレイヤーのバトルコマンドを作成する
 * @param command コマンド
 * @returns 生成結果
 */
const createAttackerCommand = (command: Command): BattleCommand => ({
  userID: attacker.userID,
  battleID: battle.battleID,
  flowID: battle.flowID,
  command,
});

/**
 * 防御側プレイヤーのバトルコマンドを作成する
 * @param command コマンド
 * @returns 生成結果
 */
const createDefenderCommand = (command: Command): BattleCommand => ({
  userID: defender.userID,
  battleID: battle.battleID,
  flowID: battle.flowID,
  command,
});

beforeEach(() => {
  uuidv4.mockImplementation(mockUniqUUID());
});

afterEach(() => {
  uuidv4.mockReset();
});

test("バトル進行の結果、バトル継続となる", () => {
  const result = progressBattle(battle, [
    createAttackerCommand({ type: "BATTERY_COMMAND", battery: 2 }),
    createDefenderCommand({ type: "BATTERY_COMMAND", battery: 1 }),
  ]);
  expect(result).toMatchSnapshot();
});

test("バトル進行の結果、バトル終了となる", () => {
  const result = progressBattle(battle, [
    createAttackerCommand({ type: "BATTERY_COMMAND", battery: 4 }),
    createDefenderCommand({ type: "BATTERY_COMMAND", battery: 0 }),
  ]);
  expect(result).toMatchSnapshot();
});
