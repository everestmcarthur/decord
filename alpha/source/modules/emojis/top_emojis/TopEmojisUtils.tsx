// Module ID: 11178
// Function ID: 11179
// Name: TopEmojisUtils
// Dependencies: [1389, 6182, 6184, 11179, 2]
// Exports: maybeFetchTopEmojisByGuild

// Module 11178 (TopEmojisUtils)
import TopEmojisActionCreators from "TopEmojisActionCreators" /* 11179 */;
import UserStore from "UserStore" /* 1389 */;
import EmojiStore from "EmojiStore" /* 6182 */;
import TopEmojiStore from "TopEmojiStore" /* 6184 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/emojis/top_emojis/TopEmojisUtils.tsx");

export function maybeFetchTopEmojisByGuild(guildId) {
  if (null != guildId) {
    if (null != UserStore.getCurrentUser()) {
      const topEmojisMetadata = EmojiStore.getTopEmojisMetadata(guildId);
      if (null != topEmojisMetadata) {
        const topEmojisTTL = topEmojisMetadata.topEmojisTTL;
        if (null != topEmojisTTL) {
          const _Date = Date;
        }
      }
      if (!TopEmojiStore.getIsFetching(guildId)) {
        const obj = TopEmojisActionCreators;
        const topEmojis = obj.fetchTopEmojis(guildId);
      }
    }
  }
}
