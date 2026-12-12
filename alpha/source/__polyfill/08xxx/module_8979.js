// Module ID: 8979
// Function ID: 8980
// Dependencies: [8969, 8980, 5284, 8966, 8964]

// Module 8979
import normalizeColor from "normalizeColor" /* 8964 */;
import _mod8966 from "module_8966" /* 8966 */;
import _mod8980 from "module_8980" /* 8980 */;
import DeprecatedStyleSheetPropType from "DeprecatedStyleSheetPropType" /* 8969 */;
import "module_5284";
import module_5284_mod from "module_5284" /* 5284 */;

let module_5284;
let module_8980;
const obj = { ellipsizeMode: module_5284.oneOf(["head", "middle", "tail", "clip"]), numberOfLines: module_5284.number, textBreakStrategy: module_5284.oneOf(["simple", "highQuality", "balanced"]), onLayout: module_5284.func, onPress: module_5284.func, onLongPress: module_5284.func, pressRetentionOffset: _mod8966, selectable: module_5284.bool, selectionColor: normalizeColor, suppressHighlighting: module_5284.bool, style: module_8980, testID: module_5284.string, nativeID: module_5284.string, allowFontScaling: module_5284.bool, maxFontSizeMultiplier: module_5284.number, accessible: module_5284.bool, adjustsFontSizeToFit: module_5284.bool, minimumFontScale: module_5284.number, disabled: module_5284.bool, dataDetectorType: module_5284.oneOf(["phoneNumber", "link", "email", "none", "all"]) };
module_8980 = DeprecatedStyleSheetPropType(_mod8980);
module_5284 = module_5284_mod;

export default obj;
