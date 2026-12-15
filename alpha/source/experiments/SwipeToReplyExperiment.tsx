// Module ID: 11949
// Function ID: 11950
// Name: SwipeToReplyExperiment
// Dependencies: [11950, 11951, 11952, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11949 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11950 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11951 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11952 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
