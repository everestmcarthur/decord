// Module ID: 17586
// Function ID: 17587
// Name: FavoritesGuildToggleSetting
// Dependencies: [8555, 11954, 1113, 4023, 17587, 10873, 2]

// Module 17586 (FavoritesGuildToggleSetting)
import intl2 from "intl" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10873 */;
import useIsFavoritesGuildVisibleDefault from "useIsFavoritesGuildVisible" /* 17587 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4023.OT1NK5);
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
