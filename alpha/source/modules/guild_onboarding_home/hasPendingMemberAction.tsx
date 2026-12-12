// Module ID: 8296
// Function ID: 8297
// Name: hasPendingMemberAction
// Dependencies: [5093, 5156, 5115, 7764, 8297, 1071, 5162, 7767, 1407, 2]
// Exports: hasPendingMemberAction

// Module 8296 (hasPendingMemberAction)
import Constants from "Constants" /* 1071 */;
import FlagUtilsAll from "FlagUtils" /* 1407 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5162 */;
import guildHasOnboardingHomeDefault from "guildHasOnboardingHome" /* 7767 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import GuildMemberStore from "GuildMemberStore" /* 5156 */;
import GuildStore from "GuildStore" /* 5115 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7764 */;
import GuildOnboardingMemberActionStore from "GuildOnboardingMemberActionStore" /* 8297 */;
import size from "module_2" /* 2 */;

const GuildFeatures = Constants.GuildFeatures;
const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
const result = size.fileFinishedImporting("modules/guild_onboarding_home/hasPendingMemberAction.tsx");

export function hasPendingMemberAction(guild_id, selectedChannelId) {
  const guild = GuildStore.getGuild(guild_id);
  const channel = ChannelStore.getChannel(selectedChannelId);
  let hasItem = null != guild && null != channel && guildHasOnboardingHomeDefault(guild);
  if (hasItem) {
    const features = guild.features;
    hasItem = features.has(GuildFeatures.GUILD_SERVER_GUIDE);
  }
  if (hasItem) {
    const hasFlag = FlagUtilsAll.hasFlag;
    FlagUtilsAll;
    const selfMember = GuildMemberStore.getSelfMember(guild.id);
    let num;
    if (selfMember != null) {
      num = selfMember.flags;
    }
    if (num == null) {
      num = 0;
    }
    hasItem = !hasFlag(num, GuildMemberFlags.COMPLETED_HOME_ACTIONS);
  }
  if (hasItem) {
    hasItem = GuildOnboardingHomeSettingsStore.hasMemberAction(guild.id, channel.id);
  }
  if (hasItem) {
    hasItem = !GuildOnboardingMemberActionStore.hasCompletedActionForChannel(guild.id, channel.id);
  }
  return hasItem;
}
