// Module ID: 13029
// Function ID: 13030
// Name: CheckpointErrorModal
// Dependencies: [21, 12756, 13030, 1113, 2]
// Exports: default

// Module 13029 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12756 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13030 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
