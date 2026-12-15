// Module ID: 9047
// Function ID: 9048
// Dependencies: [9043, 9044, 9045, 5347, 9035]

// Module 9047
import normalizeColor2 from "normalizeColor" /* 9035 */;
import _mod9043 from "module_9043" /* 9043 */;
import normalizeColor3 from "normalizeColor" /* 9044 */;
import merged22 from "merged2" /* 9045 */;
import "module_5347";
import module_5347_mod from "module_5347" /* 5347 */;

let module_5347;
const obj = { resizeMode: module_5347.oneOf(["center", "contain", "cover", "repeat", "stretch"]), backfaceVisibility: module_5347.oneOf(["visible", "hidden"]), backgroundColor: normalizeColor2, borderColor: normalizeColor2, borderWidth: module_5347.number, borderRadius: module_5347.number, overflow: module_5347.oneOf(["visible", "hidden"]), tintColor: normalizeColor2, opacity: module_5347.number, overlayColor: module_5347.string, borderTopLeftRadius: module_5347.number, borderTopRightRadius: module_5347.number, borderBottomLeftRadius: module_5347.number, borderBottomRightRadius: module_5347.number };
const size = Object.assign(_mod9043);
const normalizeColor = Object.assign(normalizeColor3);
const merged2 = Object.assign(merged22);
module_5347 = module_5347_mod;

export default obj;
