// Module ID: 14093
// Function ID: 14094
// Name: openBadgeDetailsSheet
// Dependencies: [5735, 14094, 2125, 2]
// Exports: openBadgeDetailsSheet

// Module 14093 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14094, dependencyMap.paths), c3, arg0);
}
