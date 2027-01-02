// Module ID: 17398
// Function ID: 17399
// Name: AgeGroupConfirmSetting
// Dependencies: [8659, 12550, 17396, 2]

// Module 17398 (AgeGroupConfirmSetting)
import SettingsConstants from "SettingsConstants" /* 8659 */;
import AgeGroupScreenRowProps from "AgeGroupScreenRowProps" /* 17396 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const createPressable = SettingBuilders.createPressable;
const obj = { parent: MobileUserSettings.ACCOUNT_AGE_GROUP_ASSIGNED_ADULT, usePredicate: AgeGroupScreenRowProps.useShowAssignedAdultAgeGroupRow };
const merged = Object.assign(AgeGroupScreenRowProps.AGE_GROUP_CONFIRM_ROW_PROPS);
const pressable = createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AgeGroupConfirmSetting.tsx");

export default pressable;
