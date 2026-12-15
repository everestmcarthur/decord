// Module ID: 9050
// Function ID: 9051
// Dependencies: [9040, 9051, 5347, 9037, 9035]

// Module 9050
import normalizeColor from "normalizeColor" /* 9035 */;
import _mod9037 from "module_9037" /* 9037 */;
import _mod9051 from "module_9051" /* 9051 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 9040 */;
import "module_5347";
import module_5347_mod from "module_5347" /* 5347 */;

let module_5347;
let module_9051;
const obj = { ellipsizeMode: module_5347.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5347.number, textBreakStrategy: module_5347.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5347.func, onPress: module_5347.func, onLongPress: module_5347.func, pressRetentionOffset: _mod9037, selectable: module_5347.bool, selectionColor: normalizeColor, suppressHighlighting: module_5347.bool, style: module_9051, testID: module_5347.string, nativeID: module_5347.string, allowFontScaling: module_5347.bool, maxFontSizeMultiplier: module_5347.number, accessible: module_5347.bool, adjustsFontSizeToFit: module_5347.bool, minimumFontScale: module_5347.number, disabled: module_5347.bool, dataDetectorType: module_5347.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_9051 = DeprecatedStyleSheetPropType(_mod9051);
module_5347 = module_5347_mod;

export default obj;
