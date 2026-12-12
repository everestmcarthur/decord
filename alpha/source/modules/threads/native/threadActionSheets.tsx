// Module ID: 11581
// Function ID: 11582
// Name: threadActionSheets
// Dependencies: [5670, 11582, 2125, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11581 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11582, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
