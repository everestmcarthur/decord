// Module ID: 10325
// Function ID: 10326
// Name: openPremiumPlanWhatYouLoseActionSheet
// Dependencies: [5670, 10326, 2125, 2]
// Exports: default

// Module 10325 (openPremiumPlanWhatYouLoseActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumPlanWhatYouLoseActionSheet.tsx");

export default function openPremiumPlanWhatYouLoseActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(10326, dependencyMap.paths), "PremiumPlanWhatYouLoseActionSheet", arg0);
};
