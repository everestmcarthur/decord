// Module ID: 16733
// Function ID: 16734
// Name: useHighlightSettingItem
// Dependencies: [16729, 2]
// Exports: useHighlightSettingItem

// Module 16733 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16729 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
