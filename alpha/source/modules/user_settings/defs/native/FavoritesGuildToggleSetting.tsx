// Module ID: 18075
// Function ID: 18076
// Name: FavoritesGuildToggleSetting
// Dependencies: [8659, 12550, 1114, 4077, 18076, 11003, 2]

// Module 18075 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import SettingsConstants from "SettingsConstants" /* 8659 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 11003 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 18076 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4077.OT1NK5);
  },
  parent: MobileUserSettings.APPEARANCE,
  useValue() {
    return useIsFavoritesGuildVisibleDefault(false);
  },
  onValueChange: FavoritesActionCreators.setFavoritesGuildVisibilityFromSettings
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/FavoritesGuildToggleSetting.tsx");

export default toggle;
