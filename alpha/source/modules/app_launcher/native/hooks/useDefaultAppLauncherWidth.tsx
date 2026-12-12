// Module ID: 12230
// Function ID: 12231
// Name: useDefaultAppLauncherWidth
// Dependencies: [7653, 1500, 12229, 2]
// Exports: useDefaultAppLauncherWidth

// Module 12230 (useDefaultAppLauncherWidth)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7653 */;
import AppLauncherTypes from "AppLauncherTypes" /* 12229 */;
import size from "module_2" /* 2 */;

const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
const result = size.fileFinishedImporting("modules/app_launcher/native/hooks/useDefaultAppLauncherWidth.tsx");

export function useDefaultAppLauncherWidth(TEXT) {
  const width = useWindowDimensionsDefault().width;
  let bound = width;
  if (TEXT !== AppLauncherTypes.AppLauncherEntrypoint.TEXT) {
    const _Math = Math;
    bound = Math.min(width, ACTION_SHEET_MAX_WIDTH);
  }
  return bound;
}
