// Module ID: 10489
// Function ID: 10490
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5835, 10490, 2128, 2]
// Exports: default

// Module 10489 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10490, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
