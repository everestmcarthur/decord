// Module ID: 12364
// Function ID: 12365
// Name: openGameOrganizationJoinOutcomeActionSheet
// Dependencies: [11572, 5670, 12365, 2125, 2]
// Exports: default

// Module 12364 (openGameOrganizationJoinOutcomeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11572 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_JOIN_OUTCOME_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationJoinOutcomeActionSheet.tsx");

export default function openGameOrganizationJoinOutcomeActionSheet(code, result) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, result };
  return obj.openLazy(asyncRequire(12365, dependencyMap.paths), closure_3, obj2);
};
