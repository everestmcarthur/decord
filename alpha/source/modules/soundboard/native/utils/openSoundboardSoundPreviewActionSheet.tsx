// Module ID: 18955
// Function ID: 18956
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5735, 18956, 2125, 2]
// Exports: default

// Module 18955 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18956, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
