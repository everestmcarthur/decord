// Module ID: 20937
// Function ID: 20938
// Name: openGameOrganizationLinkUnavailableActionSheet
// Dependencies: [20924, 5735, 12468, 2125, 2]
// Exports: default

// Module 20937 (openGameOrganizationLinkUnavailableActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20924 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.GAME_ORGANIZATION_LINK_UNAVAILABLE_ACTION_SHEET_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openGameOrganizationLinkUnavailableActionSheet.tsx");

export default function openGameOrganizationLinkUnavailableActionSheet(gameName, status) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { gameName, status };
  obj.openLazy(asyncRequire(12468, dependencyMap.paths), closure_3, obj2);
};
