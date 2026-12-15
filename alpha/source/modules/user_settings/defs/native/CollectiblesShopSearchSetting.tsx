// Module ID: 18199
// Function ID: 18200
// Name: CollectiblesShopSearchSetting
// Dependencies: [1071, 11954, 18200, 2]

// Module 18199 (CollectiblesShopSearchSetting)
import Constants from "Constants" /* 1071 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    return "";
  },
  parent: null,
  unsearchable: true,
  screen: {
    route: UserSettingsSections.COLLECTIBLES_SHOP_SEARCH,
    getComponent() {
      return require("CollectiblesShopSearchScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/CollectiblesShopSearchSetting.tsx");

export default route;
