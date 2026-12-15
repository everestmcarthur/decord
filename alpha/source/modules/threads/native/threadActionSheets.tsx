// Module ID: 11668
// Function ID: 11669
// Name: threadActionSheets
// Dependencies: [5735, 11669, 2125, 2]
// Exports: showThreadNotificationsBottomSheet

// Module 11668 (threadActionSheets)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/threadActionSheets.tsx");

export function showThreadNotificationsBottomSheet(channel) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channel };
  obj.openLazy(asyncRequire(11669, dependencyMap.paths), "ThreadNotificationsBottomSheet", obj2);
}
