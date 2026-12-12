// Module ID: 12134
// Function ID: 12135
// Name: openPlaintextFilePreview
// Dependencies: [5808, 12135, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12134 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12135, dependencyMap.paths), merged, PlaintextFilePreview);
}
