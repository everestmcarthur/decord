// Module ID: 18210
// Function ID: 18211
// Name: ChatSetting
// Dependencies: [1071, 12550, 1114, 18211, 18213, 2]

// Module 18210 (ChatSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import ImageTextIcon from "ImageTextIcon" /* 18211 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/VQax8"]);
  },
  parent: null,
  IconComponent: ImageTextIcon.ImageTextIcon,
  screen: {
    route: UserSettingsSections.TEXT,
    getComponent() {
      return require("SettingsChatScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ChatSetting.tsx");

export default route;
