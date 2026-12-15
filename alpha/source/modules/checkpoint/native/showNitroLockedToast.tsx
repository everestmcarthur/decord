// Module ID: 12964
// Function ID: 12965
// Name: showNitroLockedToast
// Dependencies: [6605, 6016, 2]
// Exports: default

// Module 12964 (showNitroLockedToast)
import CheckpointCustomizationUtils from "CheckpointCustomizationUtils" /* 6605 */;
import size from "module_2" /* 2 */;

let tmp;
const ToastUtils = tmp(6016);
const result = size.fileFinishedImporting("modules/checkpoint/native/showNitroLockedToast.tsx");

export default function showNitroLockedToast(checkpointRouteBlockedTrait) {
  const obj = CheckpointCustomizationUtils;
  const nitroLockedMessage = obj.getNitroLockedMessage(checkpointRouteBlockedTrait);
  if (null != nitroLockedMessage) {
    const tmpResult = ToastUtils;
    tmpResult.presentError(nitroLockedMessage);
  }
};
