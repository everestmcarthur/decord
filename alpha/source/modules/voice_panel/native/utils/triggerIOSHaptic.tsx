// Module ID: 20245
// Function ID: 20246
// Name: triggerIOSHaptic
// Dependencies: [11761, 5737, 2]
// Exports: default

// Module 20245 (triggerIOSHaptic)
import HapticUtils from "HapticUtils" /* 5737 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11761 */;
import size from "module_2" /* 2 */;

const IS_IOS = VoicePanelConstants.IS_IOS;
let result = size.fileFinishedImporting("modules/voice_panel/native/utils/triggerIOSHaptic.tsx");

export default function triggerIOSHaptic() {
  const tmp = IS_IOS;
  if (tmp) {
    const obj = HapticUtils;
    const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
  }
};
