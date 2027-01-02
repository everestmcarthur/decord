// Module ID: 12545
// Function ID: 12546
// Name: SwipeToReplyExperiment
// Dependencies: [12546, 12547, 12548, 2]
// Exports: useIsMessageSwipeActionsEnabled

// Module 12545 (SwipeToReplyExperiment)
import LaunchPadConstants from "LaunchPadConstants" /* 12546 */;
import useLaunchPadTypeDefault from "useLaunchPadType" /* 12547 */;
import SwipeToMemberListUtils from "SwipeToMemberListUtils" /* 12548 */;
import size from "module_2" /* 2 */;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
const result = size.fileFinishedImporting("experiments/SwipeToReplyExperiment.tsx");

export function useIsMessageSwipeActionsEnabled() {
  const tmp = useLaunchPadTypeDefault() === LaunchPadTypes.GESTURE_FULL;
  const obj = SwipeToMemberListUtils;
  const tmp2 = !tmp && !obj.useIsSwipeToMemberListEnabled();
  return tmp2;
}
