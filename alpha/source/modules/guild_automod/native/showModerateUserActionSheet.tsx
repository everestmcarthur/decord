// Module ID: 12508
// Function ID: 12509
// Name: showModerateUserActionSheet
// Dependencies: [5670, 12509, 2125, 2]
// Exports: default

// Module 12508 (showModerateUserActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_automod/native/showModerateUserActionSheet.tsx");

export default function showModerateUserActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12509, dependencyMap.paths), "ModerateUserActionSheet", arg0);
};
