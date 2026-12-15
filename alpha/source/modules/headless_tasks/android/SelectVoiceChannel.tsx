// Module ID: 21288
// Function ID: 21289
// Name: SelectVoiceChannel
// Dependencies: [5155, 5512, 21281, 6138, 9200, 5866, 2]

// Module 21288 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5866 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6138 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9200 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21281 */;
import ChannelStore from "ChannelStore" /* 5155 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5512 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/headless_tasks/android/SelectVoiceChannel.tsx");

export default (arg0) => {
  ({ channelId: require, connectToVoice: importDefault } = arg0);
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const tmp = importDefault;
      if (tmp) {
        const obj = SelectedChannelActionCreatorsDefault;
        const voiceChannel = obj.selectVoiceChannel(require);
      }
      if (RTCConnectionStore.getChannelId() === require) {
        const channel = ChannelStore.getChannel(tmp6);
        if (null != channel) {
          const obj3 = PrivateChannelCallUtils;
          const result = obj3.navigateToVoiceChannel(channel);
        }
      } else {
        const obj2 = transitionToChannel;
        obj2.transitionToChannel(require);
      }
      closure_0(true);
    });
  });
  return promise;
};
