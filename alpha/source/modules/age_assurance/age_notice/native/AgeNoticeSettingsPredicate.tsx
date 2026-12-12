// Module ID: 16723
// Function ID: 16724
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5906, 5907, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16723 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5906 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5907 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
