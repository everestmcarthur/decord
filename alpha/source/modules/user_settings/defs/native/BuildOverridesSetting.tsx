// Module ID: 18520
// Function ID: 18521
// Name: BuildOverridesSetting
// Dependencies: [8659, 12550, 13077, 14617, 18521, 2]

// Module 18520 (BuildOverridesSetting)
import SettingsConstants from "SettingsConstants" /* 8659 */;
import RefreshIcon from "RefreshIcon" /* 13077 */;
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14617 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    return "Build Overrides";
  },
  parent: null,
  IconComponent: RefreshIcon.RefreshIcon,
  usePredicate: useIsStaffOrDeveloperSettingPredicate.useStaffOrDeveloperSettingPredicate,
  useSearchTerms() {
    return ["build override", "branch", "commit"];
  },
  screen: {
    route: MobileUserSettings.BUILD_OVERRIDES,
    getComponent() {
      return require("BuildOverridesScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/BuildOverridesSetting.tsx");

export default route;
