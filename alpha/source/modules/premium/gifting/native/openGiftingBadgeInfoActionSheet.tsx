// Module ID: 10574
// Function ID: 10575
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5735, 10575, 2125, 2]
// Exports: default

// Module 10574 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10575, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
