// Module ID: 16855
// Function ID: 16856
// Name: AgeNoticeLazy
// Dependencies: [2, 16856, 16857]

// Module 16855 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 16856 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 16857 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
