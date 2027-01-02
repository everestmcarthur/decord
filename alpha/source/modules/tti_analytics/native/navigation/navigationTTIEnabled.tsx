// Module ID: 19582
// Function ID: 19583
// Name: navigationTTIEnabled
// Dependencies: [16979, 19583, 2]
// Exports: isNavigationTTIEnabled

// Module 19582 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16979 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19583);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
