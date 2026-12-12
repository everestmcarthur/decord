// Module ID: 18985
// Function ID: 18986
// Name: navigationTTIEnabled
// Dependencies: [16341, 18986, 2]
// Exports: isNavigationTTIEnabled

// Module 18985 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16341 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(18986);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
