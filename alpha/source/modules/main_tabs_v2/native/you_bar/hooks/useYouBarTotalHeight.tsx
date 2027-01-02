// Module ID: 12348
// Function ID: 12349
// Name: useYouBarTotalHeight
// Dependencies: [12349, 12350, 12351, 2]
// Exports: useYouBarTotalHeight

// Module 12348 (useYouBarTotalHeight)
import YouBarConstants from "YouBarConstants" /* 12349 */;
import useYouBarMargins from "useYouBarMargins" /* 12350 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 12351 */;
import size from "module_2" /* 2 */;

const YOU_BAR_HEIGHT = YouBarConstants.YOU_BAR_HEIGHT;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/hooks/useYouBarTotalHeight.tsx");

export function useYouBarTotalHeight(arg0) {
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = useYouBarMargins;
  const youBarBottomMargin = obj.useYouBarBottomMargin();
  const obj2 = useConnectionBannerHeight;
  return youBarBottomMargin + YOU_BAR_HEIGHT + obj2.useConnectionBannerHeight() + num;
}
