// Module ID: 18733
// Function ID: 18734
// Name: ConnectedGamesRouteSetting
// Dependencies: [8659, 1071, 12550, 1114, 6120, 18714, 2]

// Module 18733 (ConnectedGamesRouteSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import FriendsIcon from "FriendsIcon" /* 6120 */;
import SettingsConstants from "SettingsConstants" /* 8659 */;
import ContentAndSocialScreen from "ContentAndSocialScreen" /* 18714 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.YpCiMt);
  },
  parent: MobileUserSettings.CONTENT_AND_SOCIAL,
  IconComponent: FriendsIcon.FriendsIcon,
  screen: {
    route: UserSettingsSections.CONTENT_AND_SOCIAL,
    getComponent() {
      return ContentAndSocialScreen.ConnectedGamesPage;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ConnectedGamesRouteSetting.tsx");

export default route;
