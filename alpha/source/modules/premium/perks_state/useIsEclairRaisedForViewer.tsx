// Module ID: 10340
// Function ID: 10341
// Name: useIsEclairRaisedForViewer
// Dependencies: [10197, 2]
// Exports: useIsEclairRaisedForViewer

// Module 10340 (useIsEclairRaisedForViewer)
import EclairExperiment2 from "EclairExperiment" /* 10197 */;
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
