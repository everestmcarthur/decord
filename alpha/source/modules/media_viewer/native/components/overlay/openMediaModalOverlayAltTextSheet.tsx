// Module ID: 12002
// Function ID: 12003
// Name: openMediaModalOverlayAltTextSheet
// Dependencies: [5735, 12003, 2125, 2]
// Exports: default

// Module 12002 (openMediaModalOverlayAltTextSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/openMediaModalOverlayAltTextSheet.tsx");

export default function openMediaModalOverlayAltTextSheet(description) {
  description = description.description;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12003, dependencyMap.paths), "MediaModalOverlayAltTextSheet", { description });
};
