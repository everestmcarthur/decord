// Module ID: 12179
// Function ID: 12180
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5670, 12180, 2125, 2]
// Exports: default

// Module 12179 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12180, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
