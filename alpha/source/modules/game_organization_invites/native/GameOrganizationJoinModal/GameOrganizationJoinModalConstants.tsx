// Module ID: 12349
// Function ID: 12350
// Name: GameOrganizationJoinModalConstants
// Dependencies: [11572, 5808, 2]
// Exports: closeGameOrganizationJoinModal

// Module 12349 (GameOrganizationJoinModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11572 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationJoinModalConstants.tsx");

export const GameOrganizationJoinScenes = { VIEW: "VIEW", ACCEPT: "ACCEPT" };
export function closeGameOrganizationJoinModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
