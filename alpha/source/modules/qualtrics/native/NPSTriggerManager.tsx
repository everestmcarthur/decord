// Module ID: 20615
// Function ID: 20616
// Name: NPSTriggerManager
// Dependencies: [20616, 5478, 12016, 7058, 2]

// Module 20615 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5478 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7058 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12016 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20616 */;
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
