// Module ID: 12537
// Function ID: 12538
// Name: showKickConfirmModal
// Dependencies: [5670, 5808, 12538, 2125, 2]
// Exports: default

// Module 12537 (showKickConfirmModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_moderation/native/showKickConfirmModal.tsx");

export default function showKickConfirmModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(12538, dependencyMap.paths), merged);
};
