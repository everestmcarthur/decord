// Module ID: 5176
// Function ID: 5177
// Name: FavoritesPseudoGuild
// Dependencies: [5177, 5182, 5178, 1071, 1072, 2]

// Module 5176 (FavoritesPseudoGuild)
import Constants from "Constants" /* 1071 */;
import RouteConstants from "RouteConstants" /* 1072 */;
import createFavoritesGuildChannelRecord from "createFavoritesGuildChannelRecord" /* 5182 */;
import FavoriteStore from "FavoriteStore" /* 5177 */;
import FavoritesConstants from "FavoritesConstants" /* 5178 */;
import size from "module_2" /* 2 */;

let FAVORITES_RAW_GUILD_ID;
let c2;
let items;
let items1;
let closure_1 = createFavoritesGuildChannelRecord.createFavoritesGuildChannelRecord;
({ FAVORITES_GUILD_RECORD: c2, FAVORITES_RAW_GUILD_ID } = FavoritesConstants);
const SearchTypes = Constants.SearchTypes;
let obj = {
  id: RouteConstants.FAVORITES,
  aliases: items,
  stores: items1,
  getGuildRecord() {
    return React2;
  },
  containsChannel(channel) {
    return FavoriteStore.isChannelOrParentFavorited(channel);
  },
  getSearchContext: function getFavoritesSearchContext(isPrivate) {
    if (null == isPrivate) {
      return null;
    } else if (isPrivate.isPrivate()) {
      return { type: SearchTypes.CHANNEL, channelId: isPrivate.id };
    } else {
      const guildId = isPrivate.getGuildId();
      let tmp2 = null;
      if (null != guildId) {
        tmp2 = { type: SearchTypes.GUILD_CHANNEL, guildId, channelId: isPrivate.id };
        const obj = { type: SearchTypes.GUILD_CHANNEL, guildId, channelId: isPrivate.id };
      }
      return tmp2;
    }
  },
  getChannelRecords: function getFavoriteChannelRecords(fn) {
    const items = [];
    const favoriteChannels = FavoriteStore.getFavoriteChannels();
    for (const key10009 in favoriteChannels) {
      let tmp5 = fn(key10009);
      if (null == tmp5) {
        continue;
      } else {
        let arr = items.push(closure_1(favoriteChannels, favoriteChannels[key10009], tmp5));
        continue;
      }
      continue;
    }
    return items;
  },
  getCategoryRecords: function getFavoriteCategoryRecords() {
    const items = [];
    for (const key10006 in FavoriteStore.getFavoriteChannels()) {
      let categoryRecord = FavoriteStore.getCategoryRecord(key10006);
      if (null == categoryRecord) {
        continue;
      } else {
        let arr = items.push(categoryRecord);
        continue;
      }
      continue;
    }
    return items;
  }
};
items = [FAVORITES_RAW_GUILD_ID];
items1 = [FavoriteStore];
const result = size.fileFinishedImporting("modules/favorites/FavoritesPseudoGuild.tsx");

export const favoritesDescriptor = obj;
