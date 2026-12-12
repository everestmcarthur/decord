// Module ID: 20467
// Function ID: 20468
// Name: NPSTriggerManager
// Dependencies: [20468, 5415, 11933, 6993, 2]

// Module 20467 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6993 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11933 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20468 */;
import size from "module_2" /* 2 */;

let obj = {
  isPlatformBusy() {
    const obj = NavigationRouteUtils;
    let isModalOpenResult = obj.isModalOpen();
    if (!isModalOpenResult) {
      const tmpResult = isAlertOrActionSheetOpen;
      isModalOpenResult = tmpResult.isAlertOrActionSheetOpen(null);
    }
    if (!isModalOpenResult) {
      const tmpResult2 = useKeyboardIsOpen;
      isModalOpenResult = tmpResult2.getKeyboardIsOpen({ includeCustomKeyboard: true });
    }
    return isModalOpenResult;
  }
};
const tmp2 = new qualtrics_NPSTriggerManagerDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSTriggerManager.tsx");

export default tmp2;
