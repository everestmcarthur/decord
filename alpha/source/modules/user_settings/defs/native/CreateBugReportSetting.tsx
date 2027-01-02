// Module ID: 18533
// Function ID: 18534
// Name: CreateBugReportSetting
// Dependencies: [1365, 1366, 11697, 504, 1383, 1114, 12550, 18326, 18524, 2]

// Module 18533 (CreateBugReportSetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import DeveloperOptionsActionCreators from "DeveloperOptionsActionCreators" /* 1366 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import BugReportManagerDefault from "BugReportManager" /* 11697 */;
import WrenchIcon from "WrenchIcon" /* 18326 */;
import BugReporterSetting from "BugReporterSetting" /* 18524 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1365 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.aIkGJD);
  },
  parent: null,
  IconComponent: WrenchIcon.WrenchIcon,
  onValueChange: function handleCreateBugReportSettingToggle(arg0) {
    const setDeveloperOptionSettings = DeveloperOptionsActionCreators.setDeveloperOptionSettings;
    DeveloperOptionsActionCreators;
    const tmp3 = arg0;
    if (tmp3) {
      const result = setDeveloperOptionSettings({ bugReporterEnabled: true });
      const obj2 = BugReportManagerDefault;
      obj2.initialize();
    } else {
      const result1 = setDeveloperOptionSettings({ bugReporterEnabled: false });
      const obj = BugReportManagerDefault;
      obj.terminate(true);
    }
  },
  useValue: function useCreateBugReportSettingToggleValue() {
    let isBugReporterEnabled;
    const items = [DeveloperOptionsStore];
    const obj = get_initialized;
    return obj.useStateFromStores(items, () => isBugReporterEnabled.isBugReporterEnabled);
  },
  useDescription: function useCreateBugReportSettingDescription() {
    let stringResult;
    const obj = PlatformUtils;
    if (!obj.isIOS()) {
      const intl = tmp(1114).intl;
      stringResult = intl.string(tmp(1114).t.L1HVy6);
    }
    return stringResult;
  },
  usePredicate: BugReporterSetting.useBugReporterExperimentSettingPredicate
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/CreateBugReportSetting.tsx");

export default toggle;
