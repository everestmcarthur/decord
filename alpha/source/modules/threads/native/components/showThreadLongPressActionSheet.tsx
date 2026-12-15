// Module ID: 18501
// Function ID: 18502
// Name: showThreadLongPressActionSheet
// Dependencies: [5735, 18502, 2125, 2]
// Exports: default

// Module 18501 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/components/showThreadLongPressActionSheet.tsx");

export default function showThreadLongPressActionSheet(channelId) {
  let obj = ActionSheetActionCreatorsDefault;
  const obj2 = {
    channelId,
    onClose() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet("ThreadLongPressActionSheet");
    }
  };
  obj.openLazy(asyncRequire(18502, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
