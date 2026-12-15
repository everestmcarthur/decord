// Module ID: 16871
// Function ID: 16872
// Name: AgeGroupConfirmSetting
// Dependencies: [8555, 11954, 16869, 2]

// Module 16871 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8555 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 16869 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
