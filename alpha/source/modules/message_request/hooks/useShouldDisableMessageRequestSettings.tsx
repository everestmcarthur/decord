// Module ID: 18244
// Function ID: 18245
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5952, 5965, 8407, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18244 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5952 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5965 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8407 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useShouldDisableMessageRequestSettings.tsx");

export function useShouldDisableMessageRequestSettings() {
  const obj = AgeVerificationUtils;
  let isVerifiedTeen = obj.useIsVerifiedTeen();
  const useIsSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault;
  RegionalFeatureConfigUtils;
  if (isVerifiedTeen) {
    isVerifiedTeen = useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  }
  return isVerifiedTeen;
}
