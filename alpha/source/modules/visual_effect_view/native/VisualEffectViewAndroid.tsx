// Module ID: 5753
// Function ID: 5754
// Name: VisualEffectViewAndroid
// Dependencies: [5201, 5750, 5751, 2]

// Module 5753 (VisualEffectViewAndroid)
import VisualEffectViewNativeComponentDefault from "VisualEffectViewNativeComponent" /* 5751 */;
import DeviceUtils from "DeviceUtils" /* 5201 */;
import requireNativeComponentOrDefault from "requireNativeComponentOrDefault" /* 5750 */;
import size from "module_2" /* 2 */;

const obj = { componentName: "DCDVisualEffectView", componentFoundInstance: VisualEffectViewNativeComponentDefault };
const tmp2 = DeviceUtils.getSystemVersionMajor() >= 31;
const importDefaultResultResult = requireNativeComponentOrDefault(obj);
const result = size.fileFinishedImporting("modules/visual_effect_view/native/VisualEffectViewAndroid.tsx");

export default importDefaultResultResult;
export const MODERN_ANDROID_BLURRING_AVAILABLE = tmp2;
