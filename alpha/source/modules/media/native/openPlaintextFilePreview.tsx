// Module ID: 12217
// Function ID: 12218
// Name: openPlaintextFilePreview
// Dependencies: [5873, 12218, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12217 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12218, dependencyMap.paths), merged, PlaintextFilePreview);
}
