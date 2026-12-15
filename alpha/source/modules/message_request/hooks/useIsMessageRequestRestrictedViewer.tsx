// Module ID: 13541
// Function ID: 13542
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5952, 5965, 8407, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13541 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5952 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5965 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8407 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
