// Module ID: 12947
// Function ID: 12948
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12656, 12672, 12658, 12660, 12946, 1113, 3599, 2]
// Exports: default

// Module 12947 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3599 from "module_3599" /* 3599 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12656 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12658 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12660 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12672 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12946 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointUnavailableModal.tsx");

export default function CheckpointUnavailableModal(source) {
  useCheckpointStartedAnalyticsDefault(source.source);
  useCheckpointMusicDefault();
  const obj = useCheckpointStepAnalytics;
  const checkpointCloseAnalytics = obj.useCheckpointCloseAnalytics();
  useCheckpointForegroundTrackingDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp5 message={intl.string(_modDef3599.IaTl5H)} />;
};
