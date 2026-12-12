// Module ID: 5674
// Function ID: 5675
// Name: Patterns
// Dependencies: [5675, 5676, 5678, 5680, 5681, 5679, 5682]

// Module 5674 (Patterns)
import _modDef5675 from "module_5675" /* 5675 */;
import HapticFeedbackTypes from "HapticFeedbackTypes" /* 5676 */;
import _mod5678 from "module_5678" /* 5678 */;
import playHaptic from "playHaptic" /* 5679 */;
import _mod5680 from "module_5680" /* 5680 */;
import PATTERN_CHARS from "PATTERN_CHARS" /* 5681 */;
import TouchableHaptic from "TouchableHaptic" /* 5682 */;

for (const key10016 in HapticFeedbackTypes) {
  exports[key10016] = HapticFeedbackTypes[key10016];
  continue;
}
const PATTERN_CHARS_export = PATTERN_CHARS.PATTERN_CHARS;
const playHaptic_export = playHaptic.playHaptic;
const TouchableHaptic_export = TouchableHaptic.TouchableHaptic;

export default _modDef5675;
export const useHaptics = _mod5678.useHaptics;
export const Patterns = _mod5680.Patterns;
export const pattern = PATTERN_CHARS.pattern;
export { PATTERN_CHARS_export as PATTERN_CHARS };
export { playHaptic_export as playHaptic };
export { TouchableHaptic_export as TouchableHaptic };
export const trigger = _modDef5675.trigger;
export const stop = _modDef5675.stop;
export const isSupported = _modDef5675.isSupported;
export const triggerPattern = _modDef5675.triggerPattern;
export const getSystemHapticStatus = _modDef5675.getSystemHapticStatus;
export const setEnabled = _modDef5675.setEnabled;
export const isEnabled = _modDef5675.isEnabled;
export const impact = _modDef5675.impact;
export const playAHAP = _modDef5675.playAHAP;
