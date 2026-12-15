// Module ID: 15859
// Function ID: 15860
// Name: openShopThisLookActionSheet
// Dependencies: [5735, 15860, 2125, 2]
// Exports: openShopThisLookActionSheet

// Module 15859 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15860, dependencyMap.paths), c3, arg0, "stack");
}
