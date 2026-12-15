// Module ID: 5175
// Function ID: 5176
// Name: PseudoGuildRegistry
// Dependencies: [5176, 2]
// Exports: getPseudoGuild, getPseudoGuildStores, getPseudoGuilds, isPseudoGuildViewId

// Module 5175 (PseudoGuildRegistry)
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 5176 */;
import size from "module_2" /* 2 */;

let set;

const items = [FavoritesPseudoGuild.favoritesDescriptor];
const map = new Map();
const iter = items[Symbol.iterator]();
const nextResult = iter.next();
while (iter !== undefined) {
  let tmp3 = nextResult;
  let result = map.set(nextResult.id, nextResult);
  let aliases = nextResult.aliases;
  if (aliases == null) {
    aliases = [];
  }
  for (const item10034 of aliases) {
    let result1 = map.set(item10034, tmp3);
    continue;
  }
  continue;
}
function getPseudoGuild(guildId) {
  if (null != guildId) {
    return map.get(guildId);
  }
}
const result2 = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuild };
export function isPseudoGuildViewId(guildId) {
  let value;
  if (null != guildId) {
    value = map.get(guildId);
  }
  return null != value;
}
export function getPseudoGuilds() {
  return items;
}
export function getPseudoGuildStores() {
  set = new Set(items.flatMap((stores) => stores.stores));
  return from(set);
}
