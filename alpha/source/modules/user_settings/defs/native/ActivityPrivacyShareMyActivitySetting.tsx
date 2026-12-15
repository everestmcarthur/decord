// Module ID: 18271
// Function ID: 18272
// Name: ActivityPrivacyShareMyActivitySetting
// Dependencies: [8555, 11954, 1113, 3181, 5130, 2]

// Module 18271 (ActivityPrivacyShareMyActivitySetting)
import intl2 from "intl" /* 1113 */;
import _modDef3181 from "module_3181" /* 3181 */;
import UserSettings from "UserSettings" /* 5130 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3181.WhdCGP);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3181.UQ9RHJ);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.ShowCurrentGame.useSetting,
  onValueChange: UserSettings.ShowCurrentGame.updateSetting
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ActivityPrivacyShareMyActivitySetting.tsx");

export default toggle;
