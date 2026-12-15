// Module ID: 15297
// Function ID: 15298
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5212, 5870, 2]
// Exports: default

// Module 15297 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5870 */;
import GatedChannelStore from "GatedChannelStore" /* 5212 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
