// Module ID: 5818
// Function ID: 5819
// Name: VisualEffectViewAndroid
// Dependencies: [5264, 5815, 5816, 2]

// Module 5818 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5816 */;
import DeviceUtils from "DeviceUtils" /* 5264 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5815 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
