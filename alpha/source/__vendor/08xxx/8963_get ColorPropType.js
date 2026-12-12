// Module ID: 8963
// Function ID: 8964
// Name: get ColorPropType
// Dependencies: [8964, 8966, 8967, 8977, 8978, 8979, 8968]

// Module 8963 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_8966"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_8967"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_8977"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_8978"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_8979"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_8968"), set: undefined });

export default obj;
