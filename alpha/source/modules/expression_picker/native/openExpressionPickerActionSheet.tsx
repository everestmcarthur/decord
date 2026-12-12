// Module ID: 11083
// Function ID: 11084
// Name: openExpressionPickerActionSheet
// Dependencies: [5670, 11084, 2125, 2]
// Exports: openExpressionPickerActionSheet

// Module 11083 (openExpressionPickerActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const ExpressionPickerActionSheet = "ExpressionPickerActionSheet";
const result = size.fileFinishedImporting("modules/expression_picker/native/openExpressionPickerActionSheet.tsx");

export const EXPRESSION_PICKER_ACTION_SHEET_KEY = "ExpressionPickerActionSheet";
export function openExpressionPickerActionSheet(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(11084, dependencyMap.paths), ExpressionPickerActionSheet, arg0);
}
