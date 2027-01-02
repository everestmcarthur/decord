// Module ID: 12888
// Function ID: 12889
// Name: showChatGDMUpsellActionSheet
// Dependencies: [5835, 12889, 2128, 2]
// Exports: default

// Module 12888 (showChatGDMUpsellActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMUpsellActionSheet.tsx");

export default function showChatGDMUpsellActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12889, dependencyMap.paths), "ChatGDMUpsellActionSheet", arg0);
};
