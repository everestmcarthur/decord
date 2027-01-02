// Module ID: 17382
// Function ID: 17383
// Name: AgeNoticeLazy
// Dependencies: [2, 17383, 17384]

// Module 17382 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17383 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17384 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");
const useShowAgeNoticePromoSheet_export = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export { useShowAgeNoticePromoSheet_export as useShowAgeNoticePromoSheet };
