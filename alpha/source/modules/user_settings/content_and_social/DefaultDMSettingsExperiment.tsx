// Module ID: 18134
// Function ID: 18135
// Name: DefaultDMSettingsExperiment
// Dependencies: [5900, 5899, 5887, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18134 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5887 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5899 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5900 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
