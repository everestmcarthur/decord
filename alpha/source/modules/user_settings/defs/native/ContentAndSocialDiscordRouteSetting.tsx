// Module ID: 18249
// Function ID: 18250
// Name: ContentAndSocialDiscordRouteSetting
// Dependencies: [8555, 1071, 11954, 1113, 6020, 18231, 2]

// Module 18249 (ContentAndSocialDiscordRouteSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import FriendsIcon from "FriendsIcon" /* 6020 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import ContentAndSocialScreen from "ContentAndSocialScreen" /* 18231 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/7xJCF"]);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL,
  IconComponent: FriendsIcon.FriendsIcon,
  screen: {
    route: UserSettingsSections.CONTENT_AND_SOCIAL,
    getComponent() {
      return ContentAndSocialScreen.DiscordPermissionsPage;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ContentAndSocialDiscordRouteSetting.tsx");

export default route;
