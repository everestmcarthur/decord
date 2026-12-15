// Module ID: 10759
// Function ID: 10760
// Name: showChatGDMCustomizeActionSheet
// Dependencies: [5735, 5873, 10760, 2125, 2]
// Exports: default

// Module 10759 (showChatGDMCustomizeActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/showChatGDMCustomizeActionSheet.tsx");

export default function showChatGDMCustomizeActionSheet(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(10760, dependencyMap.paths), merged, "customize-group-dm", { presentation: "modal" });
};
