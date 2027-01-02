// Module ID: 19046
// Function ID: 19047
// Name: renderRedesignChannelListItem
// Dependencies: [19, 17, 6246, 5253, 5250, 5329, 5596, 5963, 5256, 10001, 21, 19045, 19047, 19051, 575, 7609, 9995, 18967, 1114, 13943, 19040, 19052, 18989, 5945, 19054, 19056, 19058, 19062, 19064, 19065, 19066, 19067, 19068, 19071, 19073, 19086, 19104, 19107, 18975, 19111, 1092, 19124, 19128, 19130, 5602, 19131, 18985, 6250, 18983, 19132, 2]
// Exports: calculateVoiceSummary, getChannelListItemSize, getChannelListSectionFooterSize, getChannelListSectionHasFooterDivider, getChannelListSectionHeaderSize, getFastListRecyclerKey, isMobileGuildActionRow, renderChannelListItem, renderChannelListSectionFooter, renderChannelListSectionHeader

// Module 19046 (renderRedesignChannelListItem)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ChannelTypes from "ChannelTypes" /* 1092 */;
import intl3 from "intl" /* 1114 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import FavoritesUtils from "FavoritesUtils" /* 5602 */;
import StageChannelParticipants from "StageChannelParticipants" /* 6250 */;
import FastList from "FastList" /* 7609 */;
import ChannelListState from "ChannelListState" /* 9995 */;
import Divider from "Divider" /* 13943 */;
import CategoryChannel from "CategoryChannel" /* 18967 */;
import ThreadChannelDefault from "ThreadChannel" /* 18975 */;
import VoiceUsers from "VoiceUsers" /* 18983 */;
import VoiceUserItem from "VoiceUserItem" /* 18985 */;
import VoiceUserSummary from "VoiceUserSummary" /* 18989 */;
import channel_list_v2_ChannelListUtils from "channel_list_v2/ChannelListUtils" /* 19040 */;
import GuildLiveChannelNotice from "GuildLiveChannelNotice" /* 19045 */;
import GameClaimCoachmark from "GameClaimCoachmark" /* 19047 */;
import AccountLinkBanner from "AccountLinkBanner" /* 19051 */;
import ShowAllVoiceChannelsButtonDefault from "ShowAllVoiceChannelsButton" /* 19052 */;
import GuildProgressButton from "GuildProgressButton" /* 19054 */;
import GuildMFAWarning from "GuildMFAWarning" /* 19056 */;
import SectionFooterHelpers from "SectionFooterHelpers" /* 19132 */;
import react from "react" /* 19 */;
import StageChannelParticipantStore from "StageChannelParticipantStore" /* 6246 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5596 */;
import RedesignChannelListConstants from "RedesignChannelListConstants" /* 5963 */;
import GuildSidebarConstants from "GuildSidebarConstants" /* 10001 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

const DividerDefault = Divider;

let ChannelListGuildActionRow;
let c10;
let closure_12;
let closure_14;
let closure_16;
let closure_18;
let closure_19;
let closure_20;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let unpackModuleId;
const View = react_native.View;
({ THREADED_CHANNEL_TYPES: hasOwnProperty, THREAD_CHANNEL_TYPES: metroRequire } = ChannelRecord);
({ CATEGORY_MARGIN_TOP: c10, getScaledCategoryRowHeight: unpackModuleId, getScaledChannelRowHeight: closure_12, getScaledChannelSubtitleHeight: map1, STICKY_HEADER_MARGIN_BOTTOM: closure_14 } = RedesignChannelListConstants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
({ ChannelListChannelNoticeRow: closure_16, ChannelListGuildActionRow } = GuildSidebarConstants);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = Fragment);
let closure_21 = [];
let items = [, , , , , , , , , ];
({ GUILD_ROLE_SUBSCRIPTIONS: arr[0], GUILD_HOME: arr[1], CHANNELS_AND_ROLES: arr[2], GUILD_DIRECTORY: arr[3], GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR: arr[4], GUILD_HUB_HEADER_OPTIONS: arr[5], GUILD_MOD_DASH_MEMBER_SAFETY: arr[6], GUILD_CONJURE: arr[7], GUILD_BOOSTS: arr[8], GUILD_PREMIUM_PROGRESS_BAR: arr[9] } = ChannelListGuildActionRow);
const set = new Set(items);
let obj = { nonChannelContainer: { marginHorizontal: 16 }, liveChannelNotice: obj2, gameClaimNotice: obj3, applicationAccountLinkNotice: obj4, showAllVoiceChannelsButtonLastShownChannelActive: obj5, showAllVoiceChannelsButtonLastShownChannelInactive: obj6 };
obj2 = { marginTop: GuildLiveChannelNotice.LIVE_CHANNEL_NOTICE_MARGIN_TOP, marginBottom: GuildLiveChannelNotice.LIVE_CHANNEL_NOTICE_MARGIN_BOTTOM, marginHorizontal: 16 };
obj3 = { marginTop: GameClaimCoachmark.GAME_CLAIM_NOTICE_MARGIN_TOP, marginBottom: GameClaimCoachmark.GAME_CLAIM_NOTICE_MARGIN_BOTTOM, marginHorizontal: 16 };
obj4 = { marginTop: AccountLinkBanner.ACCOUNT_LINK_BANNER_MARGIN_TOP, marginBottom: AccountLinkBanner.ACCOUNT_LINK_BANNER_MARGIN_BOTTOM, marginHorizontal: 16 };
obj5 = { marginHorizontal: 16, marginTop: nativeDefault.space.PX_16 };
obj6 = { marginHorizontal: 16, marginTop: nativeDefault.space.PX_8 };
let result = size.fileFinishedImporting("modules/channel_list_v2/native/renderRedesignChannelListItem.tsx");

export function isMobileGuildActionRow(arg0) {
  return set.has(arg0);
}
export function getFastListRecyclerKey(guildChannels, arg1, arg2, arg3) {
  if (arg1 === FastList.FastListItemTypes.ITEM) {
    if (null != arg3) {
      let id;
      if (ChannelListState.SECTION_INDEX_CHANNEL_NOTICES === arg2) {
        const channelNoticeSection = guildChannels.getChannelNoticeSection();
        id = channelNoticeSection.getRow(arg3);
      } else if (ChannelListState.SECTION_INDEX_GUILD_ACTIONS === arg2) {
        const guildActionSection = guildChannels.getGuildActionSection();
        id = guildActionSection.getRow(arg3);
      } else {
        const channelFromSectionRow = guildChannels.getChannelFromSectionRow(arg2, arg3);
        if (channelFromSectionRow != null) {
          const channel = channelFromSectionRow.channel;
          if (channel != null) {
            id = channel.id;
          }
        }
      }
      if (null != id) {
        const _HermesInternal2 = HermesInternal;
        return "" + guildChannels.id + ":SECTION:" + arg2 + ":ITEM:" + id;
      }
    }
  } else if (arg1 === FastList.FastListItemTypes.SECTION) {
    const _HermesInternal = HermesInternal;
    return "" + guildChannels.id + ":SECTION:" + arg2;
  }
}
export function renderChannelListSectionHeader(guildChannels, section, recentlyActiveChannelsEnabled, withMarginTop, categoryStyles) {
  let intl;
  let intl2;
  let shownChannelAndThreadIds;
  if (guildChannels.favoritesSectionNumber === section) {
    const obj2 = { name: intl2.string(intl3.t.mlPMCy), withMarginTop, styles: categoryStyles };
    const renderCategoryItem2 = CategoryChannel.renderCategoryItem;
    CategoryChannel;
    intl2 = intl3.intl;
    return renderCategoryItem2(obj2);
  } else if (guildChannels.recentsSectionNumber === section) {
    let tmp20Result;
    const tmp23 = CategoryChannel;
    if (recentlyActiveChannelsEnabled) {
      const obj3 = { guildId: guildChannels.id, withMarginTop };
      tmp20Result = tmp20(tmp23.RecentlyActiveCategory, obj3);
    } else {
      const SuggestedCategory = tmp23.SuggestedCategory;
      const obj4 = { guildId: guildChannels.id, channelIds: shownChannelAndThreadIds, withMarginTop };
      const categoryFromSection = guildChannels.getCategoryFromSection(section);
      shownChannelAndThreadIds = undefined;
      if (categoryFromSection != null) {
        shownChannelAndThreadIds = categoryFromSection.getShownChannelAndThreadIds();
      }
      if (shownChannelAndThreadIds == null) {
        shownChannelAndThreadIds = [];
      }
      tmp20Result = tmp20(SuggestedCategory, obj4);
    }
    return tmp20Result;
  } else if (guildChannels.voiceChannelsSectionNumber === section) {
    const categoryFromSection1 = guildChannels.getCategoryFromSection(guildChannels.voiceChannelsSectionNumber);
    let flag = false;
    let flag2 = false;
    const tmp8 = null == categoryFromSection1 || categoryFromSection1.isEmpty();
    if (!tmp8) {
      let flag3 = false;
      if (categoryFromSection1.isCollapsed) {
        flag3 = true;
      }
      flag2 = true;
      flag = flag3;
    }
    let tmp11 = null;
    const tmp10 = View;
    const tmp9 = closure_19;
    if (flag2) {
      tmp11 = closure_18(DividerDefault, {});
    }
    const items = [tmp11, ];
    let renderCategoryItemResult = null;
    if (flag) {
      const obj5 = { name: intl.string(intl3.t["V/u9Dy"]), styles: categoryStyles };
      const renderCategoryItem = CategoryChannel.renderCategoryItem;
      CategoryChannel;
      intl = intl3.intl;
      renderCategoryItemResult = renderCategoryItem(obj5);
    }
    const obj6 = { children: items };
    items[1] = renderCategoryItemResult;
    return tmp9(tmp10, obj6);
  } else {
    obj = channel_list_v2_ChannelListUtils;
    const tmp = require;
    if (obj.isNamedCategorySection(section)) {
      const namedCategoryFromSection = guildChannels.getNamedCategoryFromSection(section);
      let tmp5 = null;
      if (null != namedCategoryFromSection) {
        const obj7 = { channel: namedCategoryFromSection.record, withMarginTop };
        tmp5 = closure_18(tmp(18967).CategoryChannel, obj7);
      }
      return tmp5;
    } else {
      return null;
    }
  }
}
export function getChannelListSectionHeaderSize(guildChannels, section, fontScale, arg3) {
  const tmp = unpackModuleId(fontScale);
  let num = 0;
  if (arg3) {
    num = authStore;
  }
  if (guildChannels.favoritesSectionNumber !== section) {
    if (guildChannels.recentsSectionNumber !== section) {
      if (guildChannels.voiceChannelsSectionNumber === section) {
        const categoryFromSection = guildChannels.getCategoryFromSection(guildChannels.voiceChannelsSectionNumber);
        let flag = false;
        let flag2 = false;
        const tmp6 = null == categoryFromSection || categoryFromSection.isEmpty();
        if (!tmp6) {
          let flag3 = false;
          if (categoryFromSection.isCollapsed) {
            flag3 = true;
          }
          flag2 = true;
          flag = flag3;
        }
        let num4 = 0;
        if (flag2) {
          num4 = Divider.DIVIDER_HEIGHT;
        }
        let sum = num4;
        if (flag) {
          sum = num4 + tmp;
        }
        return sum;
      } else {
        let num2 = 0;
        obj = channel_list_v2_ChannelListUtils;
        if (obj.isNamedCategorySection(section)) {
          let num3 = 0;
          if (null != guildChannels.getNamedCategoryFromSection(section)) {
            num3 = tmp + num;
          }
          num2 = num3;
        }
        return num2;
      }
    }
  }
  return tmp + num;
}
export function renderChannelListSectionFooter(guildChannels, section, ref, channels) {
  let obj6;
  let tmp = null;
  if (null != channels) {
    obj = { guildId: guildChannels.id, channels };
    tmp = closure_18(CategoryChannel.RedesignVoiceUserSummary, obj);
  }
  if (ChannelListState.SECTION_INDEX_CHANNEL_NOTICES === section) {
    return null;
  } else if (ChannelListState.SECTION_INDEX_GUILD_ACTIONS === section) {
    const guildActionSection = guildChannels.getGuildActionSection();
    let tmp20 = null;
    const isEmptyResult = guildActionSection.isEmpty();
    if (!isEmptyResult) {
      tmp20 = closure_18(DividerDefault, {});
    }
    return tmp20;
  } else {
    if (guildChannels.favoritesSectionNumber !== section) {
      if (guildChannels.recentsSectionNumber !== section) {
        if (guildChannels.voiceChannelsSectionNumber === section) {
          let obj2;
          const categoryFromSection = guildChannels.getCategoryFromSection(section);
          if (null == categoryFromSection) {
            obj2 = { render: false, lastShownChannelActive: false };
          } else {
            obj2 = { render: true, lastShownChannelActive: SortedVoiceStateStore.countVoiceStatesForChannel(categoryFromSection.getShownChannelIds()[categoryFromSection.getShownChannelIds(categoryFromSection).length - 1]) > 0 };
            const obj3 = { render: true, lastShownChannelActive: SortedVoiceStateStore.countVoiceStatesForChannel(categoryFromSection.getShownChannelIds()[categoryFromSection.getShownChannelIds(categoryFromSection).length - 1]) > 0 };
          }
          if (obj2.render) {
            const items = [tmp, ];
            const obj4 = { children: items };
            const obj5 = { style: tmp8 ? obj.showAllVoiceChannelsButtonLastShownChannelActive : obj.showAllVoiceChannelsButtonLastShownChannelInactive, children: closure_18(ShowAllVoiceChannelsButtonDefault, obj6) };
            obj6 = { guildId: guildChannels.id, section, listRef: ref };
            items[1] = closure_18(View, obj5);
            return closure_19(View, obj4);
          }
        }
        let tmp9 = null;
        const tmp5Result = channel_list_v2_ChannelListUtils;
        if (tmp5Result.isNamedCategorySection(section)) {
          tmp9 = tmp;
        }
        return tmp9;
      }
    }
    return closure_18(DividerDefault, {});
  }
}
export function getChannelListSectionHasFooterDivider(guildChannels, diff1) {
  if (ChannelListState.SECTION_INDEX_CHANNEL_NOTICES === diff1) {
    return false;
  } else if (ChannelListState.SECTION_INDEX_GUILD_ACTIONS === diff1) {
    const guildActionSection = guildChannels.getGuildActionSection();
    return !guildActionSection.isEmpty();
  } else {
    if (guildChannels.favoritesSectionNumber !== diff1) {
      if (guildChannels.recentsSectionNumber !== diff1) {
        const voiceChannelsSectionNumber = guildChannels.voiceChannelsSectionNumber;
        return false;
      }
    }
    return true;
  }
}
export function getChannelListSectionFooterSize(guildChannels, section, result) {
  let num = 0;
  if (null != result) {
    num = VoiceUserSummary.VOICE_USER_SUMMARY_HEIGHT;
  }
  if (ChannelListState.SECTION_INDEX_CHANNEL_NOTICES === section) {
    return 0;
  } else if (ChannelListState.SECTION_INDEX_GUILD_ACTIONS === section) {
    const guildActionSection = guildChannels.getGuildActionSection();
    let num4 = 0;
    const isEmptyResult = guildActionSection.isEmpty();
    if (!isEmptyResult) {
      num4 = tmp3(13943).DIVIDER_HEIGHT;
    }
    return num4;
  } else {
    if (guildChannels.favoritesSectionNumber !== section) {
      if (guildChannels.recentsSectionNumber !== section) {
        if (guildChannels.voiceChannelsSectionNumber === section) {
          const categoryFromSection = guildChannels.getCategoryFromSection(section);
          if (null == categoryFromSection) {
            obj = { render: false, lastShownChannelActive: false };
          } else {
            obj = { render: true, lastShownChannelActive: SortedVoiceStateStore.countVoiceStatesForChannel(categoryFromSection.getShownChannelIds()[categoryFromSection.getShownChannelIds(categoryFromSection).length - 1]) > 0 };
            const obj2 = { render: true, lastShownChannelActive: SortedVoiceStateStore.countVoiceStatesForChannel(categoryFromSection.getShownChannelIds()[categoryFromSection.getShownChannelIds(categoryFromSection).length - 1]) > 0 };
          }
          let sum1 = num;
          if (obj.render) {
            let marginTop;
            const sum = num + tmp3(5945).SMALL_BUTTON_HEIGHT;
            if (tmp6) {
              marginTop = tmp9.showAllVoiceChannelsButtonLastShownChannelActive.marginTop;
            } else {
              marginTop = tmp9.showAllVoiceChannelsButtonLastShownChannelInactive.marginTop;
            }
            sum1 = sum + marginTop;
          }
          return sum1;
        } else {
          let num2 = 0;
          const tmp3Result = channel_list_v2_ChannelListUtils;
          if (tmp3Result.isNamedCategorySection(section)) {
            num2 = num;
          }
          return num2;
        }
      }
    }
    return Divider.DIVIDER_HEIGHT;
  }
}
export function renderChannelListItem(openConjureProjectId) {
  let accountLinkApplication;
  let applicationAccountLinkMarkAsDismissed;
  let channel;
  let conjureProjects;
  let gameClaimMarkAsDismissed;
  let guild;
  let guildChannels;
  let items1;
  let items3;
  let obj10;
  let obj12;
  let obj18;
  let obj2;
  let obj5;
  let row;
  let section;
  let selectedChannelId;
  let startApplicationAccountLinkAuthorization;
  let tmp21;
  let tmp43;
  let tmp59;
  ({ guildChannels, section, row, selectedChannelId, guild, gameClaimMarkAsDismissed, applicationAccountLinkMarkAsDismissed, startApplicationAccountLinkAuthorization, accountLinkApplication, conjureProjects } = openConjureProjectId);
  if (conjureProjects === undefined) {
    conjureProjects = closure_21;
  }
  openConjureProjectId = openConjureProjectId.openConjureProjectId;
  if (openConjureProjectId === undefined) {
    openConjureProjectId = null;
  }
  if (channel(9995).SECTION_INDEX_CHANNEL_NOTICES === section) {
    const channelNoticeSection = guildChannels.getChannelNoticeSection();
    const row1 = channelNoticeSection.getRow(row);
    let tmp68 = null;
    if (null != row1) {
      if (constants.SPACER === row1) {
        obj = { style: obj2 };
        obj2 = { height };
        tmp68 = closure_18(View, obj);
      } else if (constants.GUILD_PROGRESS === row1) {
        const obj4 = { style: obj.nonChannelContainer, children: closure_18(selectedChannelId(19054), obj5) };
        obj5 = { guild };
        tmp68 = closure_18(View, obj4);
      } else if (constants.MFA_WARNING === row1) {
        const obj6 = { style: obj.nonChannelContainer, children: closure_18(selectedChannelId(19056), {}) };
        tmp68 = closure_18(View, obj6);
      } else if (constants.LIVE_CHANNEL_NOTICE === row1) {
        const obj7 = { style: obj.liveChannelNotice, guild };
        tmp68 = closure_18(selectedChannelId(19045), obj7);
      } else if (constants.GAME_CLAIM === row1) {
        let tmp75 = null;
        if (null != gameClaimMarkAsDismissed) {
          const obj9 = { style: obj.gameClaimNotice, children: closure_18(selectedChannelId(19047), obj10) };
          obj10 = { guild, markAsDismissed: gameClaimMarkAsDismissed };
          tmp75 = closure_18(View, obj9);
        }
        tmp68 = tmp75;
      } else if (constants.APPLICATION_ACCOUNT_LINK === row1) {
        let tmp70 = null;
        if (null != applicationAccountLinkMarkAsDismissed) {
          tmp70 = null;
          if (null != startApplicationAccountLinkAuthorization) {
            tmp70 = null;
            if (null != accountLinkApplication) {
              const obj11 = { style: obj.applicationAccountLinkNotice, children: closure_18(selectedChannelId(19051), obj12) };
              obj12 = { markAsDismissed: applicationAccountLinkMarkAsDismissed, startAuthorization: startApplicationAccountLinkAuthorization, application: accountLinkApplication };
              tmp70 = closure_18(View, obj11);
            }
          }
        }
        tmp68 = tmp70;
      } else {
        tmp68 = null;
        if (constants.FAVORITES_SUGGESTIONS === row1) {
          tmp68 = closure_18(selectedChannelId(19058), {});
        }
      }
    }
    return tmp68;
  } else if (channel(9995).SECTION_INDEX_GUILD_ACTIONS === section) {
    const guildActionSection = guildChannels.getGuildActionSection();
    const row2 = guildActionSection.getRow(row);
    let tmp49Result = null;
    if (null != row2) {
      if (ChannelListGuildActionRow.GUILD_ROLE_SUBSCRIPTIONS === row2) {
        const obj13 = { guild, selected: selectedChannelId === StaticChannelRoute.ROLE_SUBSCRIPTIONS };
        tmp49Result = closure_18(selectedChannelId(19062), obj13);
      } else if (ChannelListGuildActionRow.GUILD_HOME === row2) {
        const obj14 = { guild, selected: selectedChannelId === StaticChannelRoute.GUILD_HOME };
        tmp49Result = closure_18(selectedChannelId(19064), obj14);
      } else if (ChannelListGuildActionRow.CHANNELS_AND_ROLES === row2) {
        const obj15 = { guild, selected: tmp59 };
        tmp59 = selectedChannelId === StaticChannelRoute.CHANNEL_BROWSER;
        const GuildRolesAndChannelsRow = tmp2(19065).GuildRolesAndChannelsRow;
        const tmp58 = closure_18;
        if (!tmp59) {
          tmp59 = selectedChannelId === StaticChannelRoute.CUSTOMIZE_COMMUNITY;
        }
        tmp49Result = tmp58(GuildRolesAndChannelsRow, obj15);
      } else if (ChannelListGuildActionRow.GUILD_DIRECTORY === row2) {
        const obj16 = { guildId: guild.id, selected: selectedChannelId === GuildChannelStore.getDirectoryChannelIds(guild.id)[0] };
        tmp49Result = closure_18(selectedChannelId(19066), obj16);
      } else if (ChannelListGuildActionRow.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR === row2) {
        const obj17 = { style: obj.nonChannelContainer, children: closure_18(channel(19067).NewMemberActionsProgress, obj18) };
        obj18 = { guildId: guild.id };
        const items = [closure_18(View, obj17), ];
        const guildActionSection1 = guildChannels.getGuildActionSection();
        let tmp51Result = null;
        const tmp49 = closure_19;
        const tmp50 = View;
        const tmp51 = closure_18;
        if (row < guildActionSection1.getRows().length - 1) {
          tmp51Result = tmp51(selectedChannelId(13943), {});
        }
        const obj19 = { children: items };
        items[1] = tmp51Result;
        tmp49Result = tmp49(tmp50, obj19);
      } else if (ChannelListGuildActionRow.GUILD_HUB_HEADER_OPTIONS === row2) {
        const obj20 = { guild };
        tmp49Result = closure_18(selectedChannelId(19068), obj20);
      } else if (ChannelListGuildActionRow.GUILD_MOD_DASH_MEMBER_SAFETY === row2) {
        const obj21 = { guild, selected: selectedChannelId === StaticChannelRoute.MEMBER_SAFETY };
        tmp49Result = closure_18(selectedChannelId(19071), obj21);
      } else if (ChannelListGuildActionRow.GUILD_CONJURE === row2) {
        const obj22 = { guild, selected: tmp43 };
        tmp43 = selectedChannelId === StaticChannelRoute.CONJURE_PROJECT;
        const tmp37 = closure_19;
        const tmp38 = View;
        const tmp40 = selectedChannelId;
        const tmp41 = selectedChannelId(19073);
        if (tmp43) {
          tmp43 = null == openConjureProjectId;
        }
        const obj23 = { children: items1 };
        items1 = [closure_18(tmp41, obj22), ];
        const obj24 = { guildId: guild.id, projects: conjureProjects, openProjectId: openConjureProjectId };
        items1[1] = closure_18(tmp40(19086), obj24);
        tmp49Result = tmp37(tmp38, obj23);
      } else if (ChannelListGuildActionRow.GUILD_BOOSTS === row2) {
        const obj25 = { guildId: guild.id };
        tmp49Result = closure_18(selectedChannelId(19104), obj25);
      } else if (ChannelListGuildActionRow.GUILD_PREMIUM_PROGRESS_BAR === row2) {
        const obj26 = { guildId: guild.id };
        const items2 = [closure_18(selectedChannelId(19107), obj26), ];
        const guildActionSection2 = guildChannels.getGuildActionSection();
        let tmp32Result = null;
        const tmp30 = closure_19;
        const tmp31 = View;
        const tmp32 = closure_18;
        const tmp33 = selectedChannelId;
        if (row < guildActionSection2.getRows().length - 1) {
          tmp32Result = tmp32(tmp33(13943), {});
        }
        const obj27 = { children: items2 };
        items2[1] = tmp32Result;
        tmp49Result = tmp30(tmp31, obj27);
      } else {
        tmp49Result = null;
        if (ChannelListGuildActionRow.GUILD_SCHEDULED_EVENTS !== row2) {
          tmp49Result = null;
          if (ChannelListGuildActionRow.GUILD_FAVORITES !== row2) {
            tmp49Result = null;
            if (ChannelListGuildActionRow.GUILD_CHANNEL_LIST_OPT_IN_NOTICE !== row2) {
              tmp49Result = null;
              if (ChannelListGuildActionRow.GUILD_SHOP !== row2) {
                const BROWSE_CHANNELS = tmp29.BROWSE_CHANNELS;
                tmp49Result = null;
              }
            }
          }
        }
      }
    }
    return tmp49Result;
  } else {
    const channelFromSectionRow = guildChannels.getChannelFromSectionRow(section, row);
    let tmp14 = null;
    if (null != channelFromSectionRow) {
      channel = channelFromSectionRow.channel;
      const record = channel.record;
      const id = record.id;
      const recentsSectionNumber = guildChannels.recentsSectionNumber;
      let type1 = null;
      if (set.has(record.type)) {
        type1 = record.type;
      }
      const type = record.type;
      if (type1 === type) {
        const obj28 = { channel: record, selected: id === selectedChannelId, muted: null, subtitle: null, isRulesChannel: guild.rulesChannelId === record.id, isSuggestedSection: tmp21 };
        tmp21 = section === recentsSectionNumber;
        ({ isMuted: obj8.muted, subtitle: obj8.subtitle } = channel);
        const obj29 = { children: items3 };
        items3 = [closure_18(selectedChannelId(19111), obj28), ];
        const threadIds = channel.threadIds;
        items3[1] = threadIds.map((threadId, threadIndex) => {
          let obj2;
          let tmp = null;
          if (null != ChannelStore.getChannel(threadId)) {
            obj = { children: closure_18(ThreadChannelDefault, obj2) };
            obj2 = { threadId, threadIndex, threadCount: channel.threadCount, selected: selectedChannelId === threadId };
            tmp = closure_18(View, obj, threadId);
          }
          return tmp;
        });
        tmp14 = closure_19(closure_20, obj29);
      } else if (channel(1092).ChannelTypes.GUILD_VOICE === type) {
        const obj30 = { channel: record, selected: id === selectedChannelId, subtitle: channel.subtitle };
        tmp14 = closure_18(selectedChannelId(19124), obj30);
      } else if (channel(1092).ChannelTypes.GUILD_STAGE_VOICE === type) {
        const obj31 = { channel: record, selected: id === selectedChannelId };
        tmp14 = closure_18(selectedChannelId(19128), obj31);
      } else {
        if (channel(1092).ChannelTypes.DM !== type) {
          if (channel(1092).ChannelTypes.GROUP_DM !== type) {
            let tmp10;
            if (section === guildChannels.voiceChannelsSectionNumber) {
              if (record.isCategory()) {
                const obj32 = { channel: record, withMarginTop: true };
                tmp10 = closure_18(tmp2(18967).CategoryChannel, obj32);
              }
              tmp14 = tmp10;
            }
            const tmp2Result = channel(5602);
            if (tmp2Result.isFavoritesGuildId(guildChannels.id)) {
              if (set2.has(record.type)) {
                const obj33 = { channel: record, selected: id === selectedChannelId, muted: null, subtitle: null, isRulesChannel: false };
                ({ isMuted: obj3.muted, subtitle: obj3.subtitle } = channel);
                tmp10 = closure_18(selectedChannelId(19111), obj33);
              }
            }
            const obj34 = { channel: record, selected: id === selectedChannelId };
            tmp10 = closure_18(selectedChannelId(19131), obj34);
          }
        }
        const obj35 = { channel: record, selected: id === selectedChannelId };
        tmp14 = closure_18(selectedChannelId(19130), obj35);
      }
    }
    return tmp14;
  }
}
export function getChannelListItemSize(liveChannelNoticeHeight) {
  let conjureProjectCount;
  let favoritesSuggestionsNoticeHeight;
  let fontScale;
  let guildChannels;
  let listViewportHeight;
  let row;
  let section;
  let voiceStates;
  ({ guildChannels, section, row, fontScale, voiceStates, favoritesSuggestionsNoticeHeight } = liveChannelNoticeHeight);
  liveChannelNoticeHeight = liveChannelNoticeHeight.liveChannelNoticeHeight;
  if (favoritesSuggestionsNoticeHeight === undefined) {
    favoritesSuggestionsNoticeHeight = 0;
  }
  ({ conjureProjectCount, listViewportHeight } = liveChannelNoticeHeight);
  if (conjureProjectCount === undefined) {
    conjureProjectCount = 0;
  }
  if (ChannelListState.SECTION_INDEX_CHANNEL_NOTICES === section) {
    const channelNoticeSection = guildChannels.getChannelNoticeSection();
    const row1 = channelNoticeSection.getRow(row);
    if (constants.SPACER === row1) {
      return closure_14;
    } else if (constants.GUILD_PROGRESS === row1) {
      const tmpResult = GuildProgressButton;
      return tmpResult.getScaledGuildProgressButtonHeight(fontScale);
    } else if (constants.MFA_WARNING === row1) {
      const tmpResult8 = GuildMFAWarning;
      return tmpResult8.getScaledGuildMFAWarningHeight(fontScale);
    } else if (constants.LIVE_CHANNEL_NOTICE === row1) {
      return liveChannelNoticeHeight;
    } else if (constants.GAME_CLAIM === row1) {
      const tmpResult9 = GameClaimCoachmark;
      return tmpResult9.getScaledGameClaimNoticeHeight(fontScale);
    } else if (constants.APPLICATION_ACCOUNT_LINK === row1) {
      const tmpResult10 = AccountLinkBanner;
      return tmpResult10.getScaledAccountLinkBannerHeight(fontScale);
    } else if (constants.FAVORITES_SUGGESTIONS === row1) {
      return favoritesSuggestionsNoticeHeight;
    } else {
      return 0;
    }
  } else if (ChannelListState.SECTION_INDEX_GUILD_ACTIONS === section) {
    const guildActionSection = guildChannels.getGuildActionSection();
    const row2 = guildActionSection.getRow(row);
    let num4 = 0;
    if (null != row2) {
      const tmp25 = authStore2(fontScale);
      num4 = tmp25;
      if (ChannelListGuildActionRow.GUILD_ROLE_SUBSCRIPTIONS !== row2) {
        num4 = tmp25;
        if (ChannelListGuildActionRow.GUILD_HOME !== row2) {
          num4 = tmp25;
          if (ChannelListGuildActionRow.CHANNELS_AND_ROLES !== row2) {
            num4 = tmp25;
            if (ChannelListGuildActionRow.GUILD_DIRECTORY !== row2) {
              num4 = tmp25;
              if (ChannelListGuildActionRow.GUILD_MOD_DASH_MEMBER_SAFETY !== row2) {
                num4 = tmp25;
                if (ChannelListGuildActionRow.GUILD_BOOSTS !== row2) {
                  if (ChannelListGuildActionRow.GUILD_CONJURE === row2) {
                    num4 = tmp25 * (1 + conjureProjectCount);
                  } else if (ChannelListGuildActionRow.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR === row2) {
                    const guildActionSection1 = guildChannels.getGuildActionSection();
                    let num8 = 0;
                    if (row < guildActionSection1.getRows().length - 1) {
                      num8 = tmp(13943).DIVIDER_HEIGHT;
                    }
                    num4 = 48 + num8;
                  } else {
                    num4 = listViewportHeight;
                    if (ChannelListGuildActionRow.GUILD_HUB_HEADER_OPTIONS !== row2) {
                      num4 = 0;
                      if (ChannelListGuildActionRow.GUILD_SCHEDULED_EVENTS !== row2) {
                        if (ChannelListGuildActionRow.GUILD_PREMIUM_PROGRESS_BAR === row2) {
                          const BOOST_PROGRESS_BAR_HEIGHT = tmp(19107).BOOST_PROGRESS_BAR_HEIGHT;
                          const guildActionSection2 = guildChannels.getGuildActionSection();
                          let num6 = 0;
                          if (row < guildActionSection2.getRows().length - 1) {
                            num6 = tmp(13943).DIVIDER_HEIGHT;
                          }
                          num4 = BOOST_PROGRESS_BAR_HEIGHT + num6;
                        } else {
                          num4 = 0;
                          if (ChannelListGuildActionRow.GUILD_FAVORITES !== row2) {
                            num4 = 0;
                            if (ChannelListGuildActionRow.GUILD_CHANNEL_LIST_OPT_IN_NOTICE !== row2) {
                              num4 = 0;
                              if (ChannelListGuildActionRow.GUILD_SHOP !== row2) {
                                const BROWSE_CHANNELS = tmp26.BROWSE_CHANNELS;
                                num4 = 0;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    return num4;
  } else {
    const tmp31 = authStore2(fontScale);
    const channelFromSectionRow = guildChannels.getChannelFromSectionRow(section, row);
    let num = 0;
    if (null != channelFromSectionRow) {
      const channel = channelFromSectionRow.channel;
      const record = channel.record;
      let type1 = null;
      if (hasOwnProperty.has(record.type)) {
        type1 = record.type;
      }
      const type = record.type;
      if (type1 === type) {
        num = tmp31 + channel.threadCount * tmp31;
      } else {
        let participantCount;
        if (ChannelTypes.ChannelTypes.GUILD_VOICE !== type) {
          if (ChannelTypes.ChannelTypes.GUILD_STAGE_VOICE !== type) {
            num = tmp31;
            if (ChannelTypes.ChannelTypes.DM !== type) {
              num = tmp31;
              if (ChannelTypes.ChannelTypes.GROUP_DM !== type) {
                if (ChannelTypes.ChannelTypes.PUBLIC_THREAD !== type) {
                  if (ChannelTypes.ChannelTypes.PRIVATE_THREAD !== type) {
                    let sum;
                    if (section === guildChannels.voiceChannelsSectionNumber) {
                      if (record.isCategory()) {
                        sum = unpackModuleId(fontScale) + authStore;
                      }
                      num = sum;
                    }
                    sum = tmp31;
                    const tmpResult11 = FavoritesUtils;
                    if (tmpResult11.isFavoritesGuildId(guildChannels.id)) {
                      const hasItem = metroRequire.has(record.type);
                      sum = tmp31;
                    }
                  }
                }
                const result = SortedVoiceStateStore.countVoiceStatesForChannel(record.id);
                let sum1 = tmp31;
                if (result > 0) {
                  const tmpResult12 = VoiceUserItem;
                  sum1 = tmp31 + result * tmpResult12.getVoiceUserHeight(fontScale);
                }
                num = sum1;
              }
            }
          }
        }
        let num2 = 0;
        if (null != channel.subtitle) {
          num2 = map1(fontScale);
        }
        const tmpResult13 = VoiceUserItem;
        const voiceUserHeight = tmpResult13.getVoiceUserHeight(fontScale);
        if (record.type === ChannelTypes.ChannelTypes.GUILD_STAGE_VOICE) {
          participantCount = StageChannelParticipantStore.getParticipantCount(record.id, tmp(6250).StageChannelParticipantNamedIndex.SPEAKER);
        } else {
          participantCount = SortedVoiceStateStore.countVoiceStatesForChannel(record.id);
        }
        let num3 = 0;
        if (record.type === ChannelTypes.ChannelTypes.GUILD_STAGE_VOICE) {
          num3 = 0;
          if (StageChannelParticipantStore.getParticipantCount(record.id, StageChannelParticipants.StageChannelParticipantNamedIndex.AUDIENCE) > 0) {
            const tmpResult14 = VoiceUsers;
            num3 = tmpResult14.getAudienceItemHeight(fontScale);
          }
        }
        let sum4 = tmp31;
        if (participantCount > 0) {
          const sum2 = tmp31 + num2;
          const sum3 = sum2 + tmp(19124).VOICE_USERS_MARGIN_TOP + voiceUserHeight * participantCount;
          sum4 = sum3 + tmp(19124).VOICE_USERS_MARGIN_BOTTOM + num3;
        }
        num = sum4;
      }
    }
    return num;
  }
}
export function calculateVoiceSummary(arg0) {
  let guildChannels;
  let optInChannelsEnabled;
  let section;
  let selectedChannelId;
  let selectedVoiceChannelId;
  let voiceStates;
  ({ guildChannels, section } = arg0);
  ({ optInChannelsEnabled, voiceStates, selectedChannelId, selectedVoiceChannelId } = arg0);
  obj = channel_list_v2_ChannelListUtils;
  if (!obj.isVoiceChannelsSection(section, guildChannels)) {
    if (section < ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY) {
      return null;
    }
  }
  const tmpResult = SectionFooterHelpers;
  if (tmpResult.getSectionFooterConfig(guildChannels, optInChannelsEnabled, section).canHaveVoiceSummary) {
    const namedCategoryFromSection = guildChannels.getNamedCategoryFromSection(section);
    if (null == namedCategoryFromSection) {
      return null;
    } else {
      const obj2 = { category: namedCategoryFromSection, selectedChannelId, selectedVoiceChannelId, voiceStates };
      const tmpResult2 = SectionFooterHelpers;
      const sectionFooterActiveVoiceChannels = tmpResult2.getSectionFooterActiveVoiceChannels(obj2);
      let tmp5 = null;
      if (0 !== sectionFooterActiveVoiceChannels.length) {
        tmp5 = sectionFooterActiveVoiceChannels;
      }
      return tmp5;
    }
  } else {
    return null;
  }
}
