// Module ID: 15346
// Function ID: 15347
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5670, 15347, 2125, 2]
// Exports: openGuildSettingsPickerModal

// Module 15346 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15347, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
