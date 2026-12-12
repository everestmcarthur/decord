// Module ID: 17946
// Function ID: 17947
// Name: InternalBuildActiveSetting
// Dependencies: [16345, 16891, 11874, 17735, 2]

// Module 17946 (InternalBuildActiveSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16891 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 17735 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16345 */;
import SettingBuilders from "SettingBuilders" /* 11874 */;
import size from "module_2" /* 2 */;

let obj = {
  useTitle() {
    return "Internal Build Active";
  },
  parent: null,
  IconComponent: MobilePhoneSettingsIcon.MobilePhoneSettingsIcon,
  useDescription: function useInternalBuildActiveDescription() {
    return "Build installed from builds.discord.tools";
  },
  usePredicate: function useHasCheckNativeUpdateSetting() {
    const obj = useIsStaffOrDeveloperSettingPredicate;
    const tmp = MobileNativeUpdateStore.hasUpdatesConfigured && obj.useStaffOrDeveloperSettingPredicate();
    return tmp;
  }
};
const createStaticResult = SettingBuilders.createStatic(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/InternalBuildActiveSetting.tsx");

export default createStaticResult;
