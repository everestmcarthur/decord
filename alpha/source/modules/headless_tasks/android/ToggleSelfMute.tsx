// Module ID: 21285
// Function ID: 21286
// Name: ToggleSelfMute
// Dependencies: [5155, 21281, 13529, 13528, 2]

// Module 21285 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13528 */;
import useMuteStates from "useMuteStates" /* 13529 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21281 */;
import ChannelStore from "ChannelStore" /* 5155 */;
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
