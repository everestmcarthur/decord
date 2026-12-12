// Module ID: 17760
// Function ID: 17761
// Name: openBuildOverridesSettings
// Dependencies: [8484, 5670, 5808, 8272, 2]
// Exports: openBuildOverridesSettings

// Module 17760 (openBuildOverridesSettings)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import openUserSettings from "openUserSettings" /* 8272 */;
import SettingsConstants from "SettingsConstants" /* 8484 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const result = size.fileFinishedImporting("modules/user_settings/dev_tools/native/openBuildOverridesSettings.tsx");

export function openBuildOverridesSettings() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.popWithKey("DevToolsNavigator");
  const obj3 = openUserSettings;
  const obj4 = { screen: MobileUserSettings.BUILD_OVERRIDES };
  obj3.openUserSettings(obj4);
}
