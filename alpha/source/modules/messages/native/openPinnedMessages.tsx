// Module ID: 12755
// Function ID: 12756
// Name: openPinnedMessages
// Dependencies: [10885, 5544, 2]
// Exports: default

// Module 12755 (openPinnedMessages)
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10885 */;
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
