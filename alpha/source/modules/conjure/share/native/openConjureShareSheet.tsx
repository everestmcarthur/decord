// Module ID: 13992
// Function ID: 13993
// Name: openConjureShareSheet
// Dependencies: [5735, 13993, 2125, 2]
// Exports: default

// Module 13992 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13993, dependencyMap.paths), "ConjureShareSheet", arg0);
};
