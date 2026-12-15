// Module ID: 13352
// Function ID: 13353
// Dependencies: [2, 13353, 13354, 13356, 13357, 13358]

// Module 13352
import ChannelBadge from "ChannelBadge" /* 13353 */;
import VocalChannelJoinButtonDefault from "VocalChannelJoinButton" /* 13354 */;
import Divider from "Divider" /* 13356 */;
import NewBadgeDefault from "NewBadge" /* 13357 */;
import GuildSearchAndInviteDefault from "GuildSearchAndInvite" /* 13358 */;
import size from "module_2" /* 2 */;

const DividerDefault = Divider;

const result = size.fileFinishedImporting("modules/channel_list_v2/native/components/index.tsx");
const Divider_export = DividerDefault;

export const renderChannelBadge = ChannelBadge.renderChannelBadge;
export const VocalChannelJoinButton = VocalChannelJoinButtonDefault;
export { Divider_export as Divider };
export const DIVIDER_MARGIN_BOTTOM = Divider.DIVIDER_MARGIN_BOTTOM;
export const DIVIDER_MARGIN_TOP = Divider.DIVIDER_MARGIN_TOP;
export const NewBadge = NewBadgeDefault;
export const GuildSearchAndInvite = GuildSearchAndInviteDefault;
