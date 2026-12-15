// Module ID: 15456
// Function ID: 15457
// Name: showShareAccountSwitcher
// Dependencies: [15398, 5735, 15457, 2125, 2]
// Exports: showShareAccountSwitcher

// Module 15456 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15398 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15457, dependencyMap.paths), closure_3, { appEntryKey: str });
}
