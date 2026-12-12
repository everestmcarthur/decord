// Module ID: 13903
// Function ID: 13904
// Name: openConjureShareSheet
// Dependencies: [5670, 13904, 2125, 2]
// Exports: default

// Module 13903 (openConjureShareSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/native/openConjureShareSheet.tsx");

export default function openConjureShareSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13904, dependencyMap.paths), "ConjureShareSheet", arg0);
};
