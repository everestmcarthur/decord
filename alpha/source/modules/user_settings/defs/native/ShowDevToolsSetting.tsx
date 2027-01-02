// Module ID: 18345
// Function ID: 18346
// Name: ShowDevToolsSetting
// Dependencies: [18346, 12550, 18343, 17163, 14617, 2]

// Module 18345 (ShowDevToolsSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14617 */;
import DevToolsNavigator from "DevToolsNavigator" /* 17163 */;
import StaffBadgeIcon from "StaffBadgeIcon" /* 18343 */;
import DevToolsScreens from "DevToolsScreens" /* 18346 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const obj = {
  useTitle() {
    return "Show Dev Tools";
  },
  parent: null,
  IconComponent: StaffBadgeIcon.StaffBadgeIcon,
  onPress: DevToolsNavigator.navigateToDevTools,
  usePredicate: useIsStaffOrDeveloperSettingPredicate.useStaffOrDeveloperSettingPredicate,
  useSearchTerms: function getAdditionalSearchTerms() {
    let values2;
    const items = [...values(DevToolsScreens.DevToolsScreens), ...values2(DevToolsScreens.PerformanceTestingScreens)];
    values2 = Object.values;
    return items.map((headerTitle) => headerTitle.headerTitle);
  },
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ShowDevToolsSetting.tsx");

export default pressable;
