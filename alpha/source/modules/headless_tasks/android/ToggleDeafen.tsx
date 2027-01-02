// Module ID: 21599
// Function ID: 21600
// Name: ToggleDeafen
// Dependencies: [5250, 21596, 15117, 14069, 2]

// Module 21599 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 14069 */;
import useDeafStates from "useDeafStates" /* 15117 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21596 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleDeafen.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const obj = useDeafStates;
      const deafStates = obj.getDeafStates(channel);
      const obj2 = VoiceActionUtils;
      obj2.createDeafHandler(deafStates).onPress();
      closure_0(true);
    });
  });
  return promise;
};
