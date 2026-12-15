// Module ID: 14532
// Function ID: 14533
// Name: JoinStageView
// Dependencies: [19, 21, 6154, 6148, 14474, 1113, 8077, 14493, 2]
// Exports: default

// Module 14532 (JoinStageView)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import StageChannelParticipants from "StageChannelParticipants" /* 6148 */;
import StageChannelParticipantStoreHooks from "StageChannelParticipantStoreHooks" /* 6154 */;
import StageChannelUtils from "StageChannelUtils" /* 8077 */;
import StageViewWithPromptsDefault from "StageViewWithPrompts" /* 14474 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/stage_channels/native/components/JoinStageView.tsx");

export default function JoinStageView(channel) {
  channel = channel.channel;
  const obj = StageChannelParticipantStoreHooks;
  const stageParticipants = obj.useStageParticipants(channel.id, StageChannelParticipants.StageChannelParticipantNamedIndex.SPEAKER);
  const found = stageParticipants.filter((type) => type.type === StageChannelParticipants.StageChannelParticipantTypes.VOICE);
  StageViewWithPromptsDefault;
  const intl = intl2.intl;
  const obj3 = StageChannelUtils;
  return <tmp2 title={intl.string(intl2.t.WZOeQv)} body={obj3.getParticipantNamesText(channel, found)}>{null}</tmp2>;
};
