// Module ID: 10397
// Function ID: 10398
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5735, 10398, 2125, 2]
// Exports: default

// Module 10397 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10398, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
