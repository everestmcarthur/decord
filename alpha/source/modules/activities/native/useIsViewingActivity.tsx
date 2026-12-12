// Module ID: 9951
// Function ID: 9952
// Name: useIsViewingActivity
// Dependencies: [5433, 9933, 5415, 9930, 504, 2]
// Exports: useIsViewingActivity

// Module 9951 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 9930 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 9933 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5433 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5415);
  const isModalOpen = obj.useIsModalOpen(ChannelCallModalDefault);
  const items = [ChannelRTCStore];
  const items1 = [channelId];
  const obj2 = channelId(504);
  const stateFromStores = obj2.useStateFromStores(items, () => ChannelRTCStore.getChatOpen(channelId), items1);
  if (tmp) {
    tmp = isModalOpen;
  }
  if (tmp) {
    tmp = !stateFromStores;
  }
  return tmp;
}
