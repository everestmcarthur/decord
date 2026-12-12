// Module ID: 15761
// Function ID: 15762
// Name: openShopThisLookActionSheet
// Dependencies: [5670, 15762, 2125, 2]
// Exports: openShopThisLookActionSheet

// Module 15761 (openShopThisLookActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

let c3 = "Shop This Look";
const result = size.fileFinishedImporting("modules/collectibles/shop_this_look/native/openShopThisLookActionSheet.tsx");

export const SHOP_THIS_LOOK_ACTION_SHEET_KEY = "Shop This Look";
export function openShopThisLookActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15762, dependencyMap.paths), c3, arg0, "stack");
}
