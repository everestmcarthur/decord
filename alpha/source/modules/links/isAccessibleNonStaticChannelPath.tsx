// Module ID: 15206
// Function ID: 15207
// Name: isAccessibleNonStaticChannelPath
// Dependencies: [5148, 5805, 2]
// Exports: default

// Module 15206 (isAccessibleNonStaticChannelPath)
import LinkUtils from "LinkUtils" /* 5805 */;
import GatedChannelStore from "GatedChannelStore" /* 5148 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/links/isAccessibleNonStaticChannelPath.tsx");

export default function isAccessibleNonStaticChannelPath(guild_id) {
  const obj = LinkUtils;
  const canViewChannelResult = obj.canViewChannel(guild_id) || GatedChannelStore.isChannelGatedAndVisible(guild_id.guild_id, guild_id.id);
  return canViewChannelResult;
};
