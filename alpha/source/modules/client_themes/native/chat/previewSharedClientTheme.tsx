// Module ID: 13652
// Function ID: 13653
// Name: previewSharedClientTheme
// Dependencies: [5835, 13653, 2128, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13652 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13653, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
