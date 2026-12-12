// Module ID: 12343
// Function ID: 12344
// Name: openGameOrganizationCantJoinActionSheet
// Dependencies: [11572, 5670, 12344, 2125, 2]
// Exports: default

// Module 12343 (openGameOrganizationCantJoinActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11572 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationInviteConstants.GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/openGameOrganizationCantJoinActionSheet.tsx");

export default function openGameOrganizationCantJoinActionSheet(code, reason) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { code, reason };
  obj.openLazy(asyncRequire(12344, dependencyMap.paths), closure_3, obj2);
};
