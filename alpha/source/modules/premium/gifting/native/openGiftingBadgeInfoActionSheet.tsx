// Module ID: 10502
// Function ID: 10503
// Name: openGiftingBadgeInfoActionSheet
// Dependencies: [5670, 10503, 2125, 2]
// Exports: default

// Module 10502 (openGiftingBadgeInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/gifting/native/openGiftingBadgeInfoActionSheet.tsx");

export default function openGiftingBadgeInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(10503, dependencyMap.paths), "GiftingBadgeInfoActionSheet");
};
