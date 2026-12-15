// Module ID: 12159
// Function ID: 12160
// Name: showLongPressMessageActionSheet
// Dependencies: [5735, 12160, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12159 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12160, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
