// Module ID: 16822
// Function ID: 16823
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5971, 5972, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16822 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5971 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5972 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
