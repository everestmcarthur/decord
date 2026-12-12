// Module ID: 12956
// Function ID: 12957
// Name: previewSharedClientTheme
// Dependencies: [5670, 12957, 2125, 2]
// Exports: handleTapPreviewSharedClientTheme

// Module 12956 (previewSharedClientTheme)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/client_themes/native/chat/previewSharedClientTheme.tsx");

export function handleTapPreviewSharedClientTheme(message) {
  message = message.message;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12957, dependencyMap.paths), "custom-theme-preview", { message, backdropKind: "none" });
}
