// Module ID: 15845
// Function ID: 15846
// Name: openEditNoteModal
// Dependencies: [5808, 15846, 2125, 2]
// Exports: default

// Module 15845 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15846, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
