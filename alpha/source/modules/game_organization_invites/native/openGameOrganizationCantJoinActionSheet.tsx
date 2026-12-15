// Module ID: 12425
// Function ID: 12426
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11659, 5735, 12426, 2125, 2]
// Exports: default

// Module 12425 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11659 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12426, dependencyMap.paths), closure_3, obj2);
};
