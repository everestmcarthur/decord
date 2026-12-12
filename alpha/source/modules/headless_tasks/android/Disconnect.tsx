// Module ID: 21110
// Function ID: 21111
// Name: Disconnect
// Dependencies: [5093, 21111, 9304, 2]

// Module 21110 (Disconnect)
import CallsUtils from "CallsUtils" /* 9304 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21111 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/Disconnect.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      if (null != channel) {
        const obj = CallsUtils;
        obj.handleDisconnect(channel);
      }
      closure_0(true);
    });
  });
  return promise;
};
