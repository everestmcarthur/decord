// Module ID: 14003
// Function ID: 14004
// Name: openBadgeDetailsSheet
// Dependencies: [5670, 14004, 2125, 2]
// Exports: openBadgeDetailsSheet

// Module 14003 (openBadgeDetailsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

let c3 = "badge-details";
const result = size.fileFinishedImporting("modules/badges/native/openBadgeDetailsSheet.tsx");

export const BADGE_DETAILS_SHEET_KEY = "badge-details";
export function openBadgeDetailsSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(14004, dependencyMap.paths), c3, arg0);
}
