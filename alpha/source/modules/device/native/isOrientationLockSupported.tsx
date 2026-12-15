// Module ID: 10001
// Function ID: 10002
// Name: isOrientationLockSupported
// Dependencies: [5264, 1631, 2]
// Exports: default

// Module 10001 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import DeviceUtils from "DeviceUtils" /* 5264 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/device/native/isOrientationLockSupported.tsx");

export default function isOrientationLockSupported() {
  const obj = DeviceUtils;
  let result = !obj.isIpadOS();
  obj.isIpadOS();
  if (result) {
    const tmpResult = MetaQuestUtils;
    result = !tmpResult.isMetaQuest();
  }
  if (result) {
    const tmpResult2 = DeviceUtils;
    result = tmpResult2.isOrientationLockSupported();
  }
  return result;
};
