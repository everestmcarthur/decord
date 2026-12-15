// Module ID: 16872
// Function ID: 16873
// Name: AgeGroupResetSetting
// Dependencies: [8555, 21, 11954, 1113, 3665, 16873, 5748, 16869, 2]

// Module 16872 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3665 from "module_3665" /* 3665 */;
import useAlertStore from "useAlertStore" /* 5748 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16869 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16873 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3665["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3665.Gn0SAj);
  },
  onPress() {
    SettingsAgeGroupResetAlert.default;
    const openAlert = useAlertStore.openAlert;
    useAlertStore;
    openAlert(SettingsAgeGroupResetAlert.SETTINGS_AGE_GROUP_RESET_ALERT_ID, <_default />);
  },
  withArrow: true,
  usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupResetSetting.tsx");

export default pressable;
