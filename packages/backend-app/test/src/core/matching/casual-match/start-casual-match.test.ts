import { ArmdozerIds, PilotIds } from "gbraver-burst-core";

import { CasualMatchEntry } from "../../../../../src/core/matching/casual-match/casual-match-entry";
import { startCasualMatch } from "../../../../../src/core/matching/casual-match/start-casual-match";
import { mockUniqUUID } from "../../../../mock-unique-uuid";

const { uuidv4 } = vi.hoisted(() => ({
  uuidv4: vi.fn<() => string>(),
}));

vi.mock(import("uuid"), () => ({ v4: uuidv4 }));

/** カジュアルマッチ参加プレイヤー1 */
const entry01: CasualMatchEntry = {
  userID: "user-01",
  armdozerId: ArmdozerIds.SHIN_BRAVER,
  pilotId: PilotIds.SHINYA,
  connectionId: "user-01-connection-id",
};

/** カジュアルマッチ参加プレイヤー2 */
const entry02: CasualMatchEntry = {
  userID: "user-02",
  armdozerId: ArmdozerIds.NEO_LANDOZER,
  pilotId: PilotIds.GAI,
  connectionId: "user-02-connection-id",
};

beforeEach(() => {
  uuidv4.mockImplementation(mockUniqUUID());
});

afterEach(() => {
  uuidv4.mockReset();
});

test("カジュアルマッチを正しく開始できる", () => {
  expect(startCasualMatch([entry01, entry02])).toMatchSnapshot();
});
