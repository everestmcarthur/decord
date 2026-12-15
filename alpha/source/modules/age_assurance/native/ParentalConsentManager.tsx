// Module ID: 20622
// Function ID: 20623
// Name: ParentalConsentManager
// Dependencies: [1071, 7684, 20623, 8293, 2]

// Module 20622 (ParentalConsentManager)
import Constants from "Constants" /* 1071 */;
import AppStoreAgeSignalReport from "AppStoreAgeSignalReport" /* 8293 */;
import AppStoreConsentReinstatement from "AppStoreConsentReinstatement" /* 20623 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7684 */;
import size from "module_2" /* 2 */;

const AppStates = Constants.AppStates;
class ParentalConsentManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.actions = {
      CONNECTION_OPEN_SUPPLEMENTAL() {
        const obj = AppStoreConsentReinstatement;
        const result = obj.isAppStoreConsentReinstatementEnabledForSession();
        const obj2 = AppStoreAgeSignalReport;
        const result1 = obj2.beginAppStoreAgeSignalReport(result);
        const obj3 = AppStoreConsentReinstatement;
        const result2 = obj3.beginAppStoreConsentReinstatement();
      },
      POST_CONNECTION_OPEN() {
        const obj = AppStoreAgeSignalReport;
        return obj.startPendingAppStoreAgeSignalReport();
      },
      APP_STATE_UPDATE(arg0) {
        return require.handleAppStateUpdate(arg0);
      },
      LOGOUT() {
        const obj = AppStoreConsentReinstatement;
        return obj.cancelAppStoreConsentReinstatement();
      }
    };
    return applyArgumentsResult;
  }
  handleAppStateUpdate(state) {
    if (state.state === AppStates.ACTIVE) {
      const obj = AppStoreAgeSignalReport;
      const result = obj.resumeAppStoreAgeSignalReport();
    }
  }
}
const prototype = ParentalConsentManager.prototype;
const parentalConsentManager = new ParentalConsentManager();
let result = size.fileFinishedImporting("modules/age_assurance/native/ParentalConsentManager.tsx");

export default parentalConsentManager;
