// Module ID: 15364
// Function ID: 15365
// Name: showShareAccountSwitcher
// Dependencies: [15306, 5670, 15365, 2125, 2]
// Exports: showShareAccountSwitcher

// Module 15364 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15306 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15365, dependencyMap.paths), closure_3, { appEntryKey: str });
}
