// Module ID: 12042
// Function ID: 12043
// Name: openPinnedMessages
// Dependencies: [10684, 5416, 2]
// Exports: default

// Module 12042 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5416 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10684 */;
import size from "module_2" /* 2 */;

const constants = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
const result = size.fileFinishedImporting("modules/messages/native/openPinnedMessages.tsx");

export default function openPinnedMessages(channelId, source) {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  const tmp = null != rootNavigationRef && rootNavigationRef.isReady();
  if (tmp) {
    const obj2 = { initialRouteName: constants.PINNED_MESSAGES, channelId, source };
    rootNavigationRef.navigate("sidebar", obj2);
  }
};
