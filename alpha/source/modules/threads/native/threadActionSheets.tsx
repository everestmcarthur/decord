// Module ID: 12181
// Function ID: 12182
// Name: threadActionSheets
// Dependencies: [5835, 12182, 2128, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 12181 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(12182, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
