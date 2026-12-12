// Module ID: 16756
// Function ID: 16757
// Name: AgeNoticeLazy
// Dependencies: [2, 16757, 16758]

// Module 16756 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16757 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
