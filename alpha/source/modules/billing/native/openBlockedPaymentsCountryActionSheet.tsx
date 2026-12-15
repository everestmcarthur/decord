// Module ID: 10358
// Function ID: 10359
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5735, 10359, 2125, 2]
// Exports: default

// Module 10358 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10359, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
