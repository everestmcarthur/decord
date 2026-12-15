// Module ID: 18281
// Function ID: 18282
// Name: NotifyServerMembersOnGoLiveSetting
// Dependencies: [8555, 11954, 1113, 3181, 5130, 18282, 2]

// Module 18281 (NotifyServerMembersOnGoLiveSetting)
import intl2 from "intl" /* 1113 */;
import _modDef3181 from "module_3181" /* 3181 */;
import UserSettings from "UserSettings" /* 5130 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import go_live_GoLiveNotificationUtils from "go_live/GoLiveNotificationUtils" /* 18282 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3181["9l5u6A"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef3181.QcmgBF);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL_DISCORD,
  useValue: UserSettings.NotifyServerMembersOnGoLive.useSetting,
  onValueChange: go_live_GoLiveNotificationUtils.onNotifyServerMembersOnGoLiveSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/NotifyServerMembersOnGoLiveSetting.tsx");

export default toggle;
