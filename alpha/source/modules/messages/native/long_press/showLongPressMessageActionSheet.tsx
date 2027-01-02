// Module ID: 12789
// Function ID: 12790
// Name: showLongPressMessageActionSheet
// Dependencies: [5835, 12790, 2128, 2]
// Exports: showLongPressMessageActionSheet

// Module 12789 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const MessageLongPressActionSheet = "MessageLongPressActionSheet";
const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export const ACTION_SHEET_KEY = "MessageLongPressActionSheet";
export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12790, dependencyMap.paths), MessageLongPressActionSheet, arg0);
}
