// Module ID: 10210
// Function ID: 10211
// Name: useIsEclairRaisedForViewer
// Dependencies: [10068, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10210 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 10068 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/perks_state/useIsEclairRaisedForViewer.tsx");

export function useIsEclairRaisedForViewer(PremiumFeatureUpsell, showEclairUploadLimit) {
  let enabled = showEclairUploadLimit.showEclairUploadLimit;
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  const obj = { location: PremiumFeatureUpsell };
  if (enabled) {
    enabled = EclairExperiment.useConfig(obj, { autoTrackExposure: enabled }).enabled;
  }
  return enabled;
}
