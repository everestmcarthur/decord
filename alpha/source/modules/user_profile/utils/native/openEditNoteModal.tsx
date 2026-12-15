// Module ID: 15943
// Function ID: 15944
// Name: openEditNoteModal
// Dependencies: [5873, 15944, 2125, 2]
// Exports: default

// Module 15943 (openEditNoteModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/utils/native/openEditNoteModal.tsx");

export default function openEditNoteModal(merged) {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(15944, dependencyMap.paths), merged, undefined, { presentation: "modal" });
};
