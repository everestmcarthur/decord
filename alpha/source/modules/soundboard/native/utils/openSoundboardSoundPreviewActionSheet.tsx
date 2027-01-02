// Module ID: 19441
// Function ID: 19442
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5835, 19442, 2128, 2]
// Exports: default

// Module 19441 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(19442, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
