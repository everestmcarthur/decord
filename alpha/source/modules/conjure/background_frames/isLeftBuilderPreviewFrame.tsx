// Module ID: 16569
// Function ID: 16570
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15269, 7894, 12346, 2]
// Exports: default

// Module 16569 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7894 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12346 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15269 */;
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
