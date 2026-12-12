// Module ID: 16772
// Function ID: 16773
// Name: AgeGroupConfirmSetting
// Dependencies: [8484, 11874, 16770, 2]

// Module 16772 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8484 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16770 */;
import SettingBuilders from "SettingBuilders" /* 11874 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
