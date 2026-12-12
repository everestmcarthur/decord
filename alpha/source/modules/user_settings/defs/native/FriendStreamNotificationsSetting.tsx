// Module ID: 17682
// Function ID: 17683
// Name: FriendStreamNotificationsSetting
// Dependencies: [8484, 11874, 1113, 5068, 17683, 2]

// Module 17682 (FriendStreamNotificationsSetting)
import intl2 from "intl" /* 1113 */;
import UserSettings from "UserSettings" /* 5068 */;
import SettingsConstants from "SettingsConstants" /* 8484 */;
import GoLiveNotificationUtils from "GoLiveNotificationUtils" /* 17683 */;
import SettingBuilders from "SettingBuilders" /* 11874 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.FEFn90);
  },
  parent: MobileUserSettings.NOTIFICATIONS,
  useValue: UserSettings.StreamNotificationsEnabled.useSetting,
  onValueChange: GoLiveNotificationUtils.onGoLiveNotificationSettingsChanged
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FriendStreamNotificationsSetting.tsx");

export default toggle;
