// Module ID: 10899
// Function ID: 10900
// Name: showThreadBrowserModal
// Dependencies: [10684, 8315, 5416, 2]
// Exports: default

// Module 10899 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5416 */;
import ThreadUtils from "ThreadUtils" /* 8315 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10684 */;
import size from "module_2" /* 2 */;

const constants = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
let result = size.fileFinishedImporting("modules/threads/native/showThreadBrowserModal.tsx");

export default function showThreadBrowserModal(id) {
  const obj = ThreadUtils;
  const result = obj.trackThreadBrowserOpened();
  const obj2 = RootNavigationRef;
  const rootNavigationRef = obj2.getRootNavigationRef();
  const tmp2 = null != rootNavigationRef && rootNavigationRef.isReady();
  if (tmp2) {
    const obj3 = { channelId: id.id, initialRouteName: constants.THREADS };
    rootNavigationRef.navigate("sidebar", obj3);
  }
};
