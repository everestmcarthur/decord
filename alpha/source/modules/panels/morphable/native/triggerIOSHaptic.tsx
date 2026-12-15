// Module ID: 20196
// Function ID: 20197
// Name: triggerIOSHaptic
// Dependencies: [11762, 5737, 2]
// Exports: default

// Module 20196 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5737 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11762 */;
import size from "module_2" /* 2 */;

const IS_IOS = MorphablePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/panels/morphable/native/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  const tmp = IS_IOS;
  if (tmp) {
    const obj = HapticUtils;
    const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};
