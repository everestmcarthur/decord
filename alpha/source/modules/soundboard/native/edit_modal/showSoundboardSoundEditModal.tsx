// Module ID: 20665
// Function ID: 20666
// Name: showSoundboardSoundEditModal
// Dependencies: [5670, 5808, 20666, 2125, 2]
// Exports: default

// Module 20665 (showSoundboardSoundEditModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/edit_modal/showSoundboardSoundEditModal.tsx");

export default function showSoundboardSoundEditModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20666, dependencyMap.paths), merged, "SoundboardSoundEditModal");
};
