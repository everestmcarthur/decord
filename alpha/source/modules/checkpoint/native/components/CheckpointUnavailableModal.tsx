// Module ID: 13031
// Function ID: 13032
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12740, 12756, 12742, 12744, 13030, 1113, 3661, 2]
// Exports: default

// Module 13031 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3661 from "module_3661" /* 3661 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12740 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12742 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12744 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12756 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13030 */;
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
  return <tmp5 message={intl.string(_modDef3661.IaTl5H)} />;
};
