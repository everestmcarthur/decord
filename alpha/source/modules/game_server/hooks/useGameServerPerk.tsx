// Module ID: 13681
// Function ID: 13682
// Name: useGameServerPerk
// Dependencies: [19, 8591, 8596, 8595, 7836, 504, 13682, 1113, 3501, 13683, 2]
// Exports: default

// Module 13681 (useGameServerPerk)
import intl3 from "intl" /* 1113 */;
import _modDef3501 from "module_3501" /* 3501 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8595 */;
import GameServerConstants from "GameServerConstants" /* 8596 */;
import _modDef13683 from "module_13683" /* 13683 */;
import react from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8591 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_5 = GameServerConstants.GAME_SERVER_POWERUP_SKU_ID;
const GuildPowerupType = GuildPowerupsConstants.GuildPowerupType;
const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerPerk.tsx");

export default function useGameServerPerk(guildId) {
  let gameName2;
  let skuId;
  let stateFromStores;
  _require = guildId;
  let obj = require("GameServerExperiment");
  const gameServerEnabled = obj.useGameServerEnabled(guildId, "useGameServerPerk");
  let obj2 = require("get initialized");
  const items = [gameName2];
  stateFromStores = obj2.useStateFromStores(items, () => GameServerStore.getLowestGameCostForGuild(guildId));
  const tmp3 = gameServerEnabled(stateFromStores[6])();
  const gameName = tmp3.gameName;
  gameName2 = tmp3.gameName2;
  const items1 = [gameServerEnabled, stateFromStores, gameName, gameName2];
  return gameName.useMemo(() => {
    let intl;
    let intl2;
    let obj2;
    let tmp = null;
    if (gameServerEnabled) {
      tmp = null;
      if (null != stateFromStores) {
        const obj = { skuId, title: intl.string(_modDef3501["B3OfL/"]), description: intl2.format(_modDef3501["+UqyGU"], obj2), cost: tmp2, dependencies: [], type: GuildPowerupType.PERK, animatedImageUrl: _modDef13683, staticImageUrl: _modDef13683 };
        intl = intl3.intl;
        intl2 = intl3.intl;
        tmp = obj;
        obj2 = { gameName, gameName2 };
      }
    }
    return tmp;
  }, items1);
};
