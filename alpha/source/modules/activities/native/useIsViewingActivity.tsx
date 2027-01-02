// Module ID: 10150
// Function ID: 10151
// Name: useIsViewingActivity
// Dependencies: [5578, 10132, 5543, 10129, 504, 2]
// Exports: useIsViewingActivity

// Module 10150 (useIsViewingActivity)
import ChannelCallModalDefault from "ChannelCallModal" /* 10129 */;
import useIsActivityFocusedDefault from "useIsActivityFocused" /* 10132 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/native/useIsViewingActivity.tsx");

export function useIsViewingActivity(channelId) {
  channelId = channelId.channelId;
  let tmp = useIsActivityFocusedDefault(channelId);
  const obj = channelId(5543);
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
