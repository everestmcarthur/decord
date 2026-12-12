// Module ID: 10687
// Function ID: 10688
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5670, 5808, 10688, 2125, 2]
// Exports: default

// Module 10687 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10688, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
