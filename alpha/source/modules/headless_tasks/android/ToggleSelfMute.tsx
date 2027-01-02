// Module ID: 21600
// Function ID: 21601
// Name: ToggleSelfMute
// Dependencies: [5250, 21596, 14070, 14069, 2]

// Module 21600 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 14069 */;
import useMuteStates from "useMuteStates" /* 14070 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21596 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleSelfMute.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const obj = useMuteStates;
      const muteStates = obj.getMuteStates({ channel });
      const obj2 = VoiceActionUtils;
      obj2.createMuteHandler(muteStates).onPress();
      closure_0(true);
    });
  });
  return promise;
};
