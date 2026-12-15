// Module ID: 9034
// Function ID: 9035
// Name: get ColorPropType
// Dependencies: [9035, 9037, 9038, 9048, 9049, 9050, 9039]

// Module 9034 (get ColorPropType)
const require = globalThis.__r;

const obj = {};
Object.defineProperty(obj, "ColorPropType", { get: () => require("normalizeColor"), set: undefined });
Object.defineProperty(obj, "EdgeInsetsPropType", { get: () => require("module_9037"), set: undefined });
Object.defineProperty(obj, "ImagePropTypes", { get: () => require("module_9038"), set: undefined });
Object.defineProperty(obj, "PointPropType", { get: () => require("module_9048"), set: undefined });
Object.defineProperty(obj, "TextInputPropTypes", { get: () => require("module_9049"), set: undefined });
Object.defineProperty(obj, "TextPropTypes", { get: () => require("module_9050"), set: undefined });
Object.defineProperty(obj, "ViewPropTypes", { get: () => require("module_9039"), set: undefined });

export default obj;
