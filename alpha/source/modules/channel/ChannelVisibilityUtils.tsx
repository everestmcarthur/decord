// Module ID: 11002
// Function ID: 11003
// Name: ChannelVisibilityUtils
// Dependencies: [8375, 5211, 5339, 2]
// Exports: isChannelCurrentlyVisible

// Module 11002 (ChannelVisibilityUtils)
import ChannelSectionStore from "ChannelSectionStore" /* 8375 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5211 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/ChannelVisibilityUtils.tsx");

export function isChannelCurrentlyVisible(id) {
  const channelId = SelectedChannelStore.getChannelId(SelectedGuildStore.getGuildId());
  const tmp2 = channelId === id || ChannelSectionStore.getCurrentSidebarChannelId(channelId) === id;
  return tmp2;
}
