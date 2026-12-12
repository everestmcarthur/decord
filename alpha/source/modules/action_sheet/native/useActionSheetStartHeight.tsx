// Module ID: 11080
// Function ID: 11081
// Name: useActionSheetStartHeight
// Dependencies: [7653, 1500, 2]
// Exports: default

// Module 11080 (useActionSheetStartHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7653 */;
import size from "module_2" /* 2 */;

let closure_2 = ActionSheetConstants.ACTION_SHEET_START_HEIGHT_RATIO;
const result = size.fileFinishedImporting("modules/action_sheet/native/useActionSheetStartHeight.tsx");

export default function useActionSheetHeight() {
  return useWindowDimensionsDefault().height * closure_2;
};
