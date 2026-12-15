// Module ID: 6221
// Function ID: 6222
// Name: getSystemVersion
// Dependencies: [5264, 2]
// Exports: getSystemVersion

// Module 6221 (getSystemVersion)
import DeviceUtils from "DeviceUtils" /* 5264 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/feature_gating/getSystemVersion.native.tsx");

export function getSystemVersion() {
  const obj = DeviceUtils;
  return obj.getSystemVersion();
}
