// Module ID: 5484
// Function ID: 5485
// Name: getGuildTransitionRoute
// Dependencies: [5485, 5491, 5155, 5238, 5167, 5211, 5492, 1071, 5161, 7828, 10731, 7815, 5175, 7801, 2]
// Exports: getGuildTransitionRoute

// Module 5484 (getGuildTransitionRoute)
import ChannelConstants from "ChannelConstants" /* 5161 */;
import PseudoGuildRegistry from "PseudoGuildRegistry" /* 5175 */;
import ConjureUtils from "ConjureUtils" /* 7801 */;
import SlayerStorefrontUtils from "SlayerStorefrontUtils" /* 7815 */;
import OnboardingHomeUtils from "OnboardingHomeUtils" /* 7828 */;
import canUseGuildSpace from "canUseGuildSpace" /* 10731 */;
import ConjureServerProjectRouteStore from "ConjureServerProjectRouteStore" /* 5485 */;
import GuildOnboardingStore from "GuildOnboardingStore" /* 5491 */;
import ChannelStore from "ChannelStore" /* 5155 */;
import GuildChannelStore from "GuildChannelStore" /* 5238 */;
import GuildStore from "GuildStore" /* 5167 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5211 */;
import PrivateChannelSortStore from "PrivateChannelSortStore" /* 5492 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
({ ME: c9, WATERWHEELS: c10 } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
const result = size.fileFinishedImporting("modules/routing/getGuildTransitionRoute.tsx");

export function getGuildTransitionRoute(id) {
  if (id === authStore) {
    return [null, null];
  } else {
    const channelId = SelectedChannelStore.getChannelId(id);
    const defaultChannel = GuildChannelStore.getDefaultChannel(id);
    id = undefined;
    if (defaultChannel != null) {
      id = defaultChannel.id;
    }
    if (id == null) {
      let tmp3;
      if (id === React4) {
        const privateChannelIds = PrivateChannelSortStore.getPrivateChannelIds();
        let first;
        if (privateChannelIds.length > 0) {
          first = privateChannelIds[0];
        }
        tmp3 = first;
      }
      id = tmp3;
    }
    if (channelId === StaticChannelRoute.GUILD_ONBOARDING) {
      if (!GuildOnboardingStore.shouldShowOnboarding(id)) {
        const items = [id, null];
        return items;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_HOME) {
      const obj = OnboardingHomeUtils;
      if (!obj.canSeeOnboardingHome(id)) {
        const items1 = [id, null];
        return items1;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_SPACE) {
      let tmp25;
      const items2 = [, ];
      const obj6 = canUseGuildSpace;
      if (obj6.canUseGuildSpace(GuildStore.getGuild(id), "getChannelIdForGuildTransition")) {
        items2[0] = channelId;
        items2[1] = null;
        tmp25 = items2;
      } else {
        items2[0] = id;
        items2[1] = null;
        tmp25 = items2;
      }
      return tmp25;
    } else {
      if (channelId === StaticChannelRoute.GAME_SHOP) {
        const obj2 = SlayerStorefrontUtils;
        if (obj2.canSeeGameShop(id)) {
          const items3 = [channelId, null];
          return items3;
        }
      }
      if (channelId !== StaticChannelRoute.CONJURE) {
        if (channelId !== StaticChannelRoute.CONJURE_PROJECT) {
          const channel = ChannelStore.getChannel(channelId);
          if (null != channel) {
            if (!channel.isGuildVocal()) {
              const obj3 = PseudoGuildRegistry;
              const pseudoGuild = obj3.getPseudoGuild(id);
              if (null != pseudoGuild) {
                let items4;
                if (!pseudoGuild.containsChannel(channel)) {
                  items4 = [id, null];
                }
                return items4;
              }
              const items5 = [channelId, null];
              items4 = items5;
            }
          }
          const items6 = [id, null];
          return items6;
        }
      }
      const guild = GuildStore.getGuild(id);
      let canAccessConjureResult = null != guild;
      if (canAccessConjureResult) {
        const obj5 = ConjureUtils;
        canAccessConjureResult = obj5.canAccessConjure(guild, "getChannelIdForGuildTransition");
      }
      if (canAccessConjureResult) {
        let items8;
        let returnProjectId = null;
        if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
          returnProjectId = ConjureServerProjectRouteStore.getReturnProjectId(id);
        }
        if (null != returnProjectId) {
          const items7 = [StaticChannelRoute.CONJURE_PROJECT, returnProjectId];
          items8 = items7;
        } else {
          items8 = [CONJURE_PROJECT, null];
        }
        return items8;
      } else {
        const items9 = [id, null];
        return items9;
      }
    }
  }
}
