// Module ID: 20804
// Function ID: 20805
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5735, 5873, 20805, 2125, 2]
// Exports: default

// Module 20804 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20805, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
