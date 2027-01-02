// Module ID: 13643
// Function ID: 13644
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13357, 13373, 13359, 13361, 13642, 1114, 3715, 2]
// Exports: default

// Module 13643 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13357 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13359 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13361 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13373 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13642 */;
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
  return <tmp5 message={intl.string(_modDef3715.IaTl5H)} />;
};
