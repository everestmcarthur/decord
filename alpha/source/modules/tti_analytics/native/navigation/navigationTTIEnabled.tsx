// Module ID: 19102
// Function ID: 19103
// Name: navigationTTIEnabled
// Dependencies: [16439, 19103, 2]
// Exports: isNavigationTTIEnabled

// Module 19102 (navigationTTIEnabled)
import isTTITest from "isTTITest" /* 16439 */;
import size from "module_2" /* 2 */;

let tmp;
const NavigationTTIExperiment2 = tmp(19103);
const result = size.fileFinishedImporting("modules/tti_analytics/native/navigation/navigationTTIEnabled.tsx");

export function isNavigationTTIEnabled() {
  let enabled = isTTITest.isTTITest;
  if (!enabled) {
    const NavigationTTIExperiment = NavigationTTIExperiment2.NavigationTTIExperiment;
    enabled = NavigationTTIExperiment.getConfig({ location: "channel_navigation" }).enabled;
  }
  return enabled;
}
