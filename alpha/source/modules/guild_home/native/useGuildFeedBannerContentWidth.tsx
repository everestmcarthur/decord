// Module ID: 19017
// Function ID: 19018
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19016, 11901, 2]
// Exports: default

// Module 19017 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 11901 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19016 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
