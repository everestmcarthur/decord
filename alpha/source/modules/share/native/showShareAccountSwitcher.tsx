// Module ID: 16009
// Function ID: 16010
// Name: showShareAccountSwitcher
// Dependencies: [15859, 5835, 16010, 2128, 2]
// Exports: showShareAccountSwitcher

// Module 16009 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15859 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16010, dependencyMap.paths), closure_3, { appEntryKey: str });
}
