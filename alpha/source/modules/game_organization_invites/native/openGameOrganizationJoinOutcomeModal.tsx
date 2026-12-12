// Module ID: 12356
// Function ID: 12357
// Name: openGameOrganizationJoinOutcomeModal
// Dependencies: [11572, 5808, 12357, 2125, 2]
// Exports: default

// Module 12356 (openGameOrganizationJoinOutcomeModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11572 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeModal.tsx");

export default function openGameOrganizationJoinOutcomeModal(code, result) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { code, result };
  obj.pushLazy(asyncRequire(12357, dependencyMap.paths), obj2, closure_3);
};
