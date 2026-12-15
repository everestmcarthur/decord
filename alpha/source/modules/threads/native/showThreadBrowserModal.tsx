// Module ID: 10987
// Function ID: 10988
// Name: showThreadBrowserModal
// Dependencies: [10756, 8383, 5479, 2]
// Exports: default

// Module 10987 (showThreadBrowserModal)
import RootNavigationRef from "RootNavigationRef" /* 5479 */;
import ThreadUtils from "ThreadUtils" /* 8383 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10756 */;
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
