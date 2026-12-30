import { ArmdozerIds, PilotIds } from "gbraver-burst-core";

import { BattleEntry } from "../../../../../src/core/matching/battle-entry";
import { PrivateMatchEntry } from "../../../../../src/core/matching/private-match/private-match-entry";
import { PrivateMatching } from "../../../../../src/core/matching/private-match/private-match-make";
import { startPrivateMatch } from "../../../../../src/core/matching/private-match/start-private-match";
import { mockUniqUUID } from "../../../../mock-unique-uuid";

const { uuidv4 } = vi.hoisted(() => ({
  uuidv4: vi.fn<() => string>(),
}));

vi.mock(import("uuid"), () => ({ v4: uuidv4 }));

/** テスト用ルームID */
const roomID = "test-room-id";

/** ルームオーナーのエントリ */
const ownerEntry: BattleEntry = {
  userID: "owner",
  connectionId: "owner-connection-id",
  armdozerId: ArmdozerIds.SHIN_BRAVER,
  pilotId: PilotIds.SHINYA,
};

/** 参加者1のエントリ */
const user1Entry: PrivateMatchEntry = {
  userID: "user1",
  connectionId: "user1-connection-id",
  armdozerId: ArmdozerIds.NEO_LANDOZER,
  pilotId: PilotIds.GAI,
  roomID,
};

/** 参加者2のエントリ */
const user2Entry: PrivateMatchEntry = {
  userID: "user2",
  connectionId: "user2-connection-id",
  armdozerId: ArmdozerIds.WING_DOZER,
  pilotId: PilotIds.TSUBASA,
  roomID,
};

/** 参加者3のエントリ */
const user3Entry: PrivateMatchEntry = {
  userID: "user3",
  connectionId: "user3-connection-id",
  armdozerId: ArmdozerIds.LIGHTNING_DOZER,
  pilotId: PilotIds.RAITO,
  roomID,
};

/** プライベートマッチルームの全エントリ */
const entries: PrivateMatchEntry[] = [user1Entry, user2Entry, user3Entry];

/** マッチング結果 */
const matching: PrivateMatching = [ownerEntry, user2Entry];

beforeEach(() => {
  uuidv4.mockImplementation(mockUniqUUID());
});

afterEach(() => {
  uuidv4.mockReset();
});

test("正しくプライベートマッチを開始できる", () => {
  expect(startPrivateMatch(entries, matching)).toMatchSnapshot();
});
