// Module ID: 5867
// Function ID: 5868
// Name: useGuildIdForChannelRoute
// Dependencies: [5339, 504, 5175, 2]
// Exports: default, getGuildIdForGenericRedirect

// Module 5867 (useGuildIdForChannelRoute)
import get_initialized from "get initialized" /* 504 */;
import PseudoGuildRegistry from "PseudoGuildRegistry" /* 5175 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/routing/useGuildIdForChannelRoute.tsx");

export default function useGuildIdForChannelRoute(getGuildId) {
  let guildId;
  const items = [SelectedGuildStore];
  const obj = get_initialized;
  let stateFromStores = obj.useStateFromStores(items, () => guildId.getGuildId());
  if (null == stateFromStores) {
    stateFromStores = getGuildId.getGuildId();
  }
  return stateFromStores;
};
export function getGuildIdForGenericRedirect(channel) {
  const obj = PseudoGuildRegistry;
  const pseudoGuild = obj.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    let id;
    if (pseudoGuild.containsChannel(channel)) {
      id = pseudoGuild.id;
    }
    return id;
  }
  id = channel.getGuildId();
}
