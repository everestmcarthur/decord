// Module ID: 11869
// Function ID: 11870
// Name: SwipeToReplyExperiment
// Dependencies: [11870, 11871, 11872, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 11869 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 11870 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 11871 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 11872 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
