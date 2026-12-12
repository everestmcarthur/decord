// Module ID: 12618
// Function ID: 12619
// Name: openSoundmojiActionSheet
// Dependencies: [6742, 5670, 12619, 2125, 2]
// Exports: default

// Module 12618 (openSoundmojiActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import SoundmojiRenderingExperiment from "SoundmojiRenderingExperiment" /* 6742 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2125);
const result = size.fileFinishedImporting("modules/premium/sounds/soundmoji/native/utils/openSoundmojiActionSheet.tsx");

export default function openSoundmojiActionSheet(arg0) {
  const obj = SoundmojiRenderingExperiment;
  const tmp2 = dependencyMap;
  if (obj.getSoundmojiRenderingExperiment({ location: "openSoundmojiActionSheet" })) {
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.openLazy(asyncRequire(12619, tmp2.paths), "soundmoji_actionsheet_key", arg0);
  }
};
