// Module ID: 10520
// Function ID: 10521
// Name: BalanceWidgetPill
// Dependencies: [2, 10521, 10531, 10529, 10532]

// Module 10520 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10521 */;
import BalanceCounter from "BalanceCounter" /* 10529 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10531 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10532 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
