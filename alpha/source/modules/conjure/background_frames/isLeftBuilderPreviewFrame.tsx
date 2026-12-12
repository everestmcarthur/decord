// Module ID: 16471
// Function ID: 16472
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15178, 7829, 12263, 2]
// Exports: default

// Module 16471 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7829 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12263 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15178 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/background_frames/isLeftBuilderPreviewFrame.tsx");

export default function isLeftBuilderPreviewFrame(surface) {
  const obj = conjurePreviewSurface;
  let result = obj.isConjurePreviewSurface(surface.surface);
  if (result) {
    result = isConjureApplicationDefault(surface.applicationId);
  }
  if (result) {
    result = ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId;
  }
  if (result) {
    const tmpResult = conjurePreviewSurface;
    result = tmpResult.getConjureBuilderPreviewShownFrameId(surface.applicationId) === surface.id;
  }
  return result;
};
