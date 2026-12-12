// Module ID: 18133
// Function ID: 18134
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5887, 5900, 8339, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18133 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5887 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5900 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8339 */;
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
