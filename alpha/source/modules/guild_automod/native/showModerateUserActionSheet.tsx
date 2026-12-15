// Module ID: 12592
// Function ID: 12593
// Name: showModerateUserActionSheet
// Dependencies: [5735, 12593, 2125, 2]
// Exports: default

// Module 12592 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12593, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
