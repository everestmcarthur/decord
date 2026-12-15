// Module ID: 15438
// Function ID: 15439
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5735, 15439, 2125, 2]
// Exports: openGuildSettingsPickerModal

// Module 15438 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15439, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
