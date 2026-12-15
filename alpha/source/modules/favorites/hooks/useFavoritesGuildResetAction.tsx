// Module ID: 18524
// Function ID: 18525
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5339, 1071, 5130, 5514, 1099, 10873, 1113, 4023, 2]
// Exports: default

// Module 18524 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import UserSettings from "UserSettings" /* 5130 */;
import FavoritesUtils from "FavoritesUtils" /* 5514 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10873 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildResetAction.tsx");

export default function useFavoritesGuildResetAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj = { isAvailable: setting, label: intl.string(_modDef4023.YkET6R), subLabel: intl2.string(_modDef4023.ZzcwNk), perform: callback };
  callback = react.useCallback(() => {
    const obj = FavoritesUtils;
    if (obj.isFavoritesGuildId(guildId.getGuildId())) {
      const tmpResult = router_utils;
      tmpResult.transitionTo(constants.ME);
    }
    const tmpResult2 = FavoritesActionCreators;
    tmpResult2.resetFavoritesGuild();
  }, []);
  intl = intl3.intl;
  intl2 = intl3.intl;
  return obj;
};
