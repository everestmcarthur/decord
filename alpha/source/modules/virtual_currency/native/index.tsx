// Module ID: 10649
// Function ID: 10650
// Name: BalanceWidgetPill
// Dependencies: [2, 10650, 10660, 10658, 10661]

// Module 10649 (BalanceWidgetPill)
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10650 */;
import BalanceCounter from "BalanceCounter" /* 10658 */;
import BalanceWidgetPillButton from "BalanceWidgetPillButton" /* 10660 */;
import BalanceWidgetActionSheetDefault from "BalanceWidgetActionSheet" /* 10661 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/virtual_currency/native/index.tsx");
const BalanceWidgetPillButton_export = BalanceWidgetPillButton.BalanceWidgetPillButton;
const BalanceCounter_export = BalanceCounter.BalanceCounter;

export const BalanceWidgetPill = virtual_currency_BalanceWidgetPill.BalanceWidgetPill;
export { BalanceWidgetPillButton_export as BalanceWidgetPillButton };
export { BalanceCounter_export as BalanceCounter };
export const BalanceWidgetActionSheet = BalanceWidgetActionSheetDefault;
