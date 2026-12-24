import type { BattleProgressPolling } from "./battle-progress-polling";
import type { EnterCasualMatch } from "./enter-casual-match";
import type { Ping } from "./ping";
import type { SendCommand } from "./send-command";

import { CreatePrivateMatchRoom } from "./create-private-match-room";
import { EnterPrivateMatchRoom } from "./enter-private-match-room";
import { EnterRematch } from "./enter-rematch";
import { PrivateMatchMakePolling } from "./private-match-make-polling";
import { RematchMakePolling } from "./rematch-make-polling";

/** APIサーバへのリクエスト */
export type APIServerRequest =
  | Ping
  | EnterCasualMatch
  | SendCommand
  | BattleProgressPolling
  | CreatePrivateMatchRoom
  | EnterPrivateMatchRoom
  | PrivateMatchMakePolling
  | EnterRematch
  | RematchMakePolling;
