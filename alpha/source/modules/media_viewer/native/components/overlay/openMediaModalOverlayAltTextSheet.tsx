// Module ID: 11922
// Function ID: 11923
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5670, 11923, 2125, 2]
// Exports: default

// Module 11922 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11923, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
