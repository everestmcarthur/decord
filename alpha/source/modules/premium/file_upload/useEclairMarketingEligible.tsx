// Module ID: 20116
// Function ID: 20117
// Name: useEclairMarketingEligible
// Dependencies: [1389, 504, 20085, 10068, 2]
// Exports: useEclairAnnouncementEligible, useEclairUpsellEligible

// Module 20116 (useEclairMarketingEligible)
import get_initialized from "get initialized" /* 504 */;
import EclairExperiment2 from "EclairExperiment" /* 10068 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let tmp;
const EclairAnnouncementVariant = tmp(20085);
const f121850 = () => {
  const obj = EclairAnnouncementVariant;
  return obj.getEclairAnnouncementVariant(currentUser.getCurrentUser());
};
const result = size.fileFinishedImporting("modules/premium/file_upload/useEclairMarketingEligible.tsx");

export function useEclairAnnouncementEligible(MainViewTooltipActionSheets) {
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, f121850);
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  const obj2 = { location: MainViewTooltipActionSheets };
  const obj3 = { autoTrackExposure: null != stateFromStores };
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.SUBSCRIBER;
}
export function useEclairUpsellEligible(MainViewTooltipActionSheets) {
  let currentUser;
  let obj = get_initialized;
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, f121850);
  const EclairExperiment = EclairExperiment2.EclairExperiment;
  let tmp4 = null;
  const obj2 = { location: MainViewTooltipActionSheets };
  const obj3 = { autoTrackExposure: null != stateFromStores };
  if (EclairExperiment.useConfig(obj2, obj3).enabled) {
    tmp4 = stateFromStores;
  }
  return tmp4 === EclairAnnouncementVariant.EclairAnnouncementVariant.UPSELL;
}
