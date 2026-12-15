// Module ID: 12262
// Function ID: 12263
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5735, 12263, 2125, 2]
// Exports: default

// Module 12262 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12263, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
