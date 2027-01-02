// Module ID: 21550
// Function ID: 21551
// Name: PseudoGuildRegistry
// Dependencies: [21551, 21552, 5270, 2]
// Exports: initPseudoGuildLookup

// Module 21550 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21551 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21552 */;
import size from "module_2" /* 2 */;

function getPseudoGuildRegistry() {
  return closure_2;
}
const items = [FavoritesPseudoGuild.favoritesDescriptor, CapGuildDescriptor.capDescriptor];
let closure_2 = freeze(items);
const result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuildRegistry };
export function initPseudoGuildLookup() {
  const obj = PseudoGuildLookup;
  obj.setPseudoGuildLoader(getPseudoGuildRegistry);
}
