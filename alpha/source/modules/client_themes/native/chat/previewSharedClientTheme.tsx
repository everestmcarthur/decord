// Module ID: 13040
// Function ID: 13041
// Name: previewSharedClientTheme
// Dependencies: [5735, 13041, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 13040 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13041, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
