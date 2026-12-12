// Module ID: 10286
// Function ID: 10287
// Name: openBlockedPaymentsCountryActionSheet
// Dependencies: [5670, 10287, 2125, 2]
// Exports: default

// Module 10286 (openBlockedPaymentsCountryActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/billing/native/openBlockedPaymentsCountryActionSheet.tsx");

export default function openBlockedPaymentsCountryActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10287, dependencyMap.paths), "BlockedPaymentsCountryActionSheet");
};
