// Module ID: 17673
// Function ID: 17674
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5308, 8555, 504, 16454, 11954, 1113, 3437, 2]
// Exports: onValueChange, useValue

// Module 17673 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import _modDef3437 from "module_3437" /* 3437 */;
import SettingsConstants from "SettingsConstants" /* 8555 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16454 */;
import AccessibilityStore from "AccessibilityStore" /* 5308 */;
import SettingBuilders from "SettingBuilders" /* 11954 */;
import size from "module_2" /* 2 */;

function useValue() {
  const items = [AccessibilityStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => AccessibilityStore.displayNameStylesEnabled);
}
function onValueChange(enabled) {
  const obj = AccessibilityActionCreators;
  const result = obj.setDisplayNameStylesEnabled(enabled);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3437["2gFUEw"]);
  },
  parent: MobileUserSettings.ACCESSIBILITY,
  useValue,
  onValueChange
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/DisplayNameStylesAccessibilitySetting.tsx");

export default toggle;
export { useValue };
export { onValueChange };
