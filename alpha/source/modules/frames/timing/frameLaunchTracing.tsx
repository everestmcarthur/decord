// Module ID: 7903
// Function ID: 7904
// Name: frameLaunchTracing
// Dependencies: [7904, 5130, 2]
// Exports: getLaunchTraceGrant, isLaunchTracingEnabled

// Module 7903 (frameLaunchTracing)
import UserSettings from "UserSettings" /* 5130 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7904 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchTracing.tsx");

export function isLaunchTracingEnabled() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.getSetting();
}
export function getLaunchTraceGrant() {
  const DeveloperMode = UserSettings.DeveloperMode;
  let grant = null;
  if (DeveloperMode.getSetting()) {
    grant = FrameTraceGrantStore.getGrant();
  }
  return grant;
}
