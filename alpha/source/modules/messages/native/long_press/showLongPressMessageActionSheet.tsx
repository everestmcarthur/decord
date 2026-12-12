// Module ID: 12076
// Function ID: 12077
// Name: showLongPressMessageActionSheet
// Dependencies: [5670, 12077, 2125, 2]
// Exports: showLongPressMessageActionSheet

// Module 12076 (showLongPressMessageActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/long_press/showLongPressMessageActionSheet.tsx");

export function showLongPressMessageActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(12077, dependencyMap.paths), "MessageLongPressActionSheet", arg0);
}
