// Module ID: 12291
// Function ID: 12292
// Name: openChannelCallModalForChannelId
// Dependencies: [5093, 8002, 9128, 2]
// Exports: default

// Module 12291 (openChannelCallModalForChannelId)
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 8002 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9128 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/native/openChannelCallModalForChannelId.tsx");

export default function openChannelCallModalForChannelId(arg0, arg1) {
  const channel = ChannelStore.getChannel(arg0);
  if (null != channel) {
    let tmp = arg1 && channel.isGuildStageVoice();
    if (tmp) {
      const obj2 = StageChannelModalActionCreators;
      tmp = false === obj2.connectToStage(channel);
    }
    if (!tmp) {
      const obj3 = PrivateChannelCallUtils;
      obj3.openChannelCallModal(channel);
    }
  }
};
