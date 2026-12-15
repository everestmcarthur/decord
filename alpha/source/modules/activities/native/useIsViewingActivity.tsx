// Module ID: 10023
// Function ID: 10024
// Name: useIsViewingActivity
// Dependencies: [5496, 10005, 5478, 10002, 504, 2]
// Exports: useIsViewingActivity

// Module 10023 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10002 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10005 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5496 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5478);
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
