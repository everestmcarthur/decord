// Module ID: 18835
// Function ID: 18836
// Name: useIsCheckpointOpen
// Dependencies: [12717, 5478, 2]
// Exports: useIsCheckpointOpen

// Module 18835 (useIsCheckpointOpen)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5478 */;
import CheckpointModalConstants from "CheckpointModalConstants" /* 12717 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_MODAL_KEY = CheckpointModalConstants.CHECKPOINT_MODAL_KEY;
const result = size.fileFinishedImporting("modules/checkpoint/useIsCheckpointOpen.native.tsx");

export function useIsCheckpointOpen() {
  const obj = NavigationRouteUtils;
  return obj.useIsModalOpen(CHECKPOINT_MODAL_KEY);
}
