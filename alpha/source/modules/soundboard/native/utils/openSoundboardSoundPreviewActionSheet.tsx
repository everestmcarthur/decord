// Module ID: 18839
// Function ID: 18840
// Name: openSoundboardSoundPreviewActionSheet
// Dependencies: [5670, 18840, 2125, 2]
// Exports: default

// Module 18839 (openSoundboardSoundPreviewActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/soundboard/native/utils/openSoundboardSoundPreviewActionSheet.tsx");

export default function openSoundboardSoundPreviewActionSheet(channel, sound, analyticsSource) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel, sound, analyticsSource };
  obj.openLazy(asyncRequire(18840, dependencyMap.paths), "SoundboardSoundPreviewActionSheet", obj2, "stack");
};
