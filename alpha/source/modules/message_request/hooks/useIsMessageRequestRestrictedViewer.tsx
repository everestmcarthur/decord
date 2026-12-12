// Module ID: 13453
// Function ID: 13454
// Name: useIsMessageRequestRestrictedViewer
// Dependencies: [5887, 5900, 8339, 2]
// Exports: useIsMessageRequestRestrictedViewer

// Module 13453 (useIsMessageRequestRestrictedViewer)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5887 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5900 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8339 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useIsMessageRequestRestrictedViewer.tsx");

export function useIsMessageRequestRestrictedViewer() {
  const obj = AgeVerificationUtils;
  const isVerifiedAdult = obj.useIsVerifiedAdult();
  const obj2 = RegionalFeatureConfigUtils;
  const tmp2 = !isVerifiedAdult && obj2.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  return tmp2;
}
