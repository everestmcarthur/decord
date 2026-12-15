// Module ID: 18245
// Function ID: 18246
// Name: DefaultDMSettingsExperiment
// Dependencies: [5965, 5964, 5952, 2]
// Exports: shouldAgeVerifyForDMDefaultOff

// Module 18245 (DefaultDMSettingsExperiment)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5952 */;
import AgeGatedFeature from "AgeGatedFeature" /* 5964 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5965 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_settings/content_and_social/DefaultDMSettingsExperiment.tsx");

export function shouldAgeVerifyForDMDefaultOff() {
  const obj = RegionalFeatureConfigUtils;
  const isFeatureAgeGatedResult = obj.isFeatureAgeGated(AgeGatedFeature.AgeGatedFeature.DM_PRIVACY_SETTINGS);
  const obj2 = AgeVerificationUtils;
  const tmp2 = obj2.needsAgeVerification() && isFeatureAgeGatedResult;
  return tmp2;
}
