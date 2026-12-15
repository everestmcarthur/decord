// Module ID: 5641
// Function ID: 5642
// Name: getMediaPerformanceClass
// Dependencies: [5264, 2]
// Exports: default

// Module 5641 (getMediaPerformanceClass)
import DeviceUtils from "DeviceUtils" /* 5264 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/device/getMediaPerformanceClass.android.tsx");

export default function getMediaPerformanceClass() {
  const obj = DeviceUtils;
  return obj.getDeviceMediaPerformanceClass();
};
