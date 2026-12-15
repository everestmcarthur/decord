// Module ID: 6653
// Function ID: 6654
// Name: NativePermissionUtils
// Dependencies: [6654, 6655, 6659, 2, 6656]

// Module 6653 (NativePermissionUtils)
import ProcessArgs2 from "ProcessArgs" /* 6654 */;
import nativePermissionDesktopNullUtils from "nativePermissionDesktopNullUtils" /* 6655 */;
import NativePermissionBaseUtils from "NativePermissionBaseUtils" /* 6656 */;
import mobile_NativePermissionUtils from "mobile/NativePermissionUtils" /* 6659 */;
import size from "module_2" /* 2 */;

let _default;
const ProcessArgs = ProcessArgs2.ProcessArgs;
if (ProcessArgs.isDiscordTestSet()) {
  _default = nativePermissionDesktopNullUtils.default;
} else {
  _default = mobile_NativePermissionUtils.default;
}
const result = size.fileFinishedImporting("modules/native_permissions/NativePermissionUtils.tsx");

export default _default;
export const NativePermissionsRequestOptions = NativePermissionBaseUtils.NativePermissionsRequestOptions;
