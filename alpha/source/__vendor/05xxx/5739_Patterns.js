// Module ID: 5739
// Function ID: 5740
// Name: Patterns
// Dependencies: [5740, 5741, 5743, 5745, 5746, 5744, 5747]

// Module 5739 (Patterns)
import _modDef5740 from "module_5740" /* 5740 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5741 */;
import _mod5743 from "module_5743" /* 5743 */;
import playHaptic from "playHaptic" /* 5744 */;
import _mod5745 from "module_5745" /* 5745 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5746 */;
import TouchableHaptic from "TouchableHaptic" /* 5747 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5740;
export const useHaptics = _mod5743.useHaptics;
export const Patterns = _mod5745.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5740.trigger;
export const stop = _modDef5740.stop;
export const isSupported = _modDef5740.isSupported;
export const triggerPattern = _modDef5740.triggerPattern;
export const getSystemHapticStatus = _modDef5740.getSystemHapticStatus;
export const setEnabled = _modDef5740.setEnabled;
export const isEnabled = _modDef5740.isEnabled;
export const impact = _modDef5740.impact;
export const playAHAP = _modDef5740.playAHAP;
