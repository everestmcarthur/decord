// Module ID: 13641
// Function ID: 13642
// Name: CheckpointErrorModal
// Dependencies: [21, 13373, 13642, 1114, 2]
// Exports: default

// Module 13641 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13373 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13642 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
