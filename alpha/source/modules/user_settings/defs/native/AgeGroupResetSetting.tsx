// Module ID: 16773
// Function ID: 16774
// Name: AgeGroupResetSetting
// Dependencies: [8484, 21, 11874, 1113, 3603, 16774, 5683, 16770, 2]

// Module 16773 (AgeGroupResetSetting)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3603 from "module_3603" /* 3603 */;
import useAlertStore from "useAlertStore" /* 5683 */;
import SettingsConstants from "SettingsConstants" /* 8484 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16770 */;
import SettingsAgeGroupResetAlert from "SettingsAgeGroupResetAlert" /* 16774 */;
import SettingBuilders from "SettingBuilders" /* 11874 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const jsx = Fragment.jsx;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3603["bD//cU"]);
  },
  parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT,
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3603.Gn0SAj);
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
