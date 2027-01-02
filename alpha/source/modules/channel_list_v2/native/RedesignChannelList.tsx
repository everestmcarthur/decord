// Module ID: 18965
// Function ID: 18966
// Name: RedesignChannelList
// Dependencies: [32, 19, 17, 5399, 9993, 18878, 5262, 5302, 5596, 1071, 10001, 21, 1512, 5543, 12941, 18966, 18967, 18991, 19036, 19037, 12359, 18884, 19038, 18992, 19040, 10003, 504, 9294, 19041, 19045, 9995, 19046, 13749, 18862, 12348, 12602, 7827, 18912, 19133, 19147, 19150, 19152, 19154, 18876, 19155, 9928, 19158, 19160, 19164, 19177, 19211, 5602, 19216, 11767, 19226, 12932, 2]

// Module 18965 (RedesignChannelList)
import react_native from "react-native" /* 17 */;
import ChannelListState from "ChannelListState" /* 9995 */;
import GuildSidebarConstants from "GuildSidebarConstants" /* 10001 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13749 */;
import GuildsRenderExperiment2 from "GuildsRenderExperiment" /* 18876 */;
import useHomeDrawerGesture from "useHomeDrawerGesture" /* 18884 */;
import RedesignGuildHeaderDefault from "RedesignGuildHeader" /* 18992 */;
import registerSidebarVisibilityMethods from "registerSidebarVisibilityMethods" /* 19037 */;
import ChannelsUnreadBarsDefault from "ChannelsUnreadBars" /* 19038 */;
import renderRedesignChannelListItem from "renderRedesignChannelListItem" /* 19046 */;
import useShouldRenderChannelList from "useShouldRenderChannelList" /* 19154 */;
import GuildUpsellChannelListDefault from "GuildUpsellChannelList" /* 19164 */;
import WaterwheelsDiscoverPanelDefault from "WaterwheelsDiscoverPanel" /* 19177 */;
import GuildsEmptyDefault from "GuildsEmpty" /* 19211 */;
import NsfwGateGuildSidebarDefault from "NsfwGateGuildSidebar" /* 19226 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ChannelListStore from "ChannelListStore" /* 9993 */;
import HomeDrawerStore from "HomeDrawerStore" /* 18878 */;
import GuildStore from "GuildStore" /* 5262 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5596 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let dependencyMap, navigation;

let closure_12;
let closure_14;
let closure_16;
let closure_17;
let closure_18;
let map1;
let tmp;
const TTIFirstContentfulPaint = tmp(12932);
function GuildChannels(arg0) {
  let tmp2;
  const obj = useShouldRenderChannelList;
  const shouldRenderChannelList = obj.useShouldRenderChannelList();
  const GuildsRenderExperiment = GuildsRenderExperiment2.GuildsRenderExperiment;
  if (!GuildsRenderExperiment.useConfig({ location: "GuildChannels" }).enabled) {
    const obj2 = { shouldRender: shouldRenderChannelList };
    const merged = Object.assign(arg0);
    tmp2 = authStore3(GuildChannelsList, obj2);
  } else {
    tmp2 = null;
  }
  return tmp2;
}
function GuildChannelsList(shouldRender) {
  let accountLinkApplication;
  let applicationAccountLinkMarkAsDismissed;
  let c2;
  let channelNoticeRows;
  let constants;
  let gameClaimMarkAsDismissed;
  let openProjectId;
  let projects;
  let startApplicationAccountLinkAuthorization;
  shouldRender = shouldRender.shouldRender;
  const merged = Object.assign(shouldRender, Object.assign({ shouldRender: 0 }));
  let found1;
  dependencyMap = undefined;
  const arr = found1(19155)(merged.guild);
  const found = arr.filter(merged(19046).isMobileGuildActionRow);
  let hasItem = found.includes(ChannelListGuildActionRow.GUILD_CONJURE);
  let obj = merged(9928);
  const isConjureMobileEnabled = obj.useIsConjureMobileEnabled(hasItem, "RedesignChannelList");
  found1 = found;
  const tmp4 = merged;
  if (hasItem) {
    found1 = found;
    if (!isConjureMobileEnabled) {
      found1 = found.filter((item) => item !== constants.GUILD_CONJURE);
    }
  }
  const id = merged.guild.id;
  const tmp2Result = found1(19158);
  if (hasItem) {
    hasItem = isConjureMobileEnabled;
  }
  ({ projects, openProjectId } = tmp2Result(id, hasItem));
  tmp2Result(id, hasItem);
  ({ rows: c2, gameClaimMarkAsDismissed, applicationAccountLinkMarkAsDismissed, startApplicationAccountLinkAuthorization, accountLinkApplication } = found1(19160)(merged.guild));
  found1(19160)(merged.guild);
  const items = [ChannelListStore];
  const tmp4Result = tmp4(504);
  const stateFromStoresObject = tmp4Result.useStateFromStoresObject(items, () => {
    const obj = { guildActionRows: found1, channelNoticeRows };
    return ChannelListStore.getGuild(merged.guild.id, obj);
  });
  let tmp14 = null;
  if (shouldRender) {
    const obj2 = { guildChannels: tmp12, guildChannelsVersion: tmp13, gameClaimMarkAsDismissed, applicationAccountLinkMarkAsDismissed, startApplicationAccountLinkAuthorization, accountLinkApplication, conjureProjects: projects, openConjureProjectId: openProjectId };
    const merged1 = Object.assign(merged);
    tmp14 = closure_16(closure_19, obj2);
  }
  return tmp14;
}
function ChannelsWrapper(selectedGuildId) {
  let voiceChannelId;
  selectedGuildId = selectedGuildId.selectedGuildId;
  const selectedChannelId = selectedGuildId.selectedChannelId;
  const merged = Object.assign(selectedGuildId, Object.assign({ selectedGuildId: 0, selectedChannelId: 0 }));
  const items = [GuildStore];
  const obj = selectedGuildId(504);
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(selectedGuildId));
  const items1 = [SelectedChannelStore];
  const obj2 = selectedGuildId(504);
  const stateFromStores1 = obj2.useStateFromStores(items1, () => voiceChannelId.getVoiceChannelId());
  if (selectedGuildId === closure_13) {
    const obj3 = { style: merged.style };
    return closure_16(GuildUpsellChannelListDefault, obj3);
  } else if (selectedGuildId === closure_14) {
    const obj4 = { style: merged.style };
    return closure_16(WaterwheelsDiscoverPanelDefault, obj4);
  } else {
    if (null != stateFromStores) {
      if (selectedGuildId !== closure_12) {
        const tmp2Result = selectedGuildId(5602);
        if (tmp2Result.isFavoritesGuildId(selectedGuildId)) {
          const obj5 = { guild: stateFromStores, selectedChannelId, selectedVoiceChannelId: stateFromStores1 };
          const _default = selectedGuildId(19216).default;
          const merged1 = Object.assign(merged);
          return closure_16(_default, obj5);
        } else {
          let tmp6Result;
          const tmp2Result2 = selectedGuildId(11767);
          if (tmp2Result2.shouldNSFWGateGuild(selectedGuildId)) {
            const obj6 = { style: merged.style, guildId: selectedGuildId };
            tmp6Result = tmp6(NsfwGateGuildSidebarDefault, obj6);
          } else {
            const obj7 = { guild: stateFromStores, selectedChannelId, selectedVoiceChannelId: stateFromStores1 };
            const merged2 = Object.assign(merged);
            tmp6Result = tmp6(GuildChannels, obj7);
          }
          return tmp6Result;
        }
      }
    }
    const obj8 = { style: merged.style, selectedGuildId };
    return closure_16(GuildsEmptyDefault, obj8);
  }
}
const View = react_native.View;
({ EMPTY_NUX_SERVER: closure_12, MOBILE_GUILD_UPSELL_LIST: map1, WATERWHEELS: closure_14 } = Constants);
const ChannelListGuildActionRow = GuildSidebarConstants.ChannelListGuildActionRow;
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = Fragment);
const memoResult = react.memo(function ChannelList(gameClaimMarkAsDismissed) {
  let LayerScope;
  let contentInset;
  let items15;
  let listBottom;
  let listPaddingBottom;
  let listTop;
  let obj17;
  let row;
  let section;
  let style;
  let tmp42;
  let tmp43Result;
  let youBarTotalHeight1;
  gameClaimMarkAsDismissed = gameClaimMarkAsDismissed.gameClaimMarkAsDismissed;
  const guild = gameClaimMarkAsDismissed.guild;
  const guildChannels = gameClaimMarkAsDismissed.guildChannels;
  const selectedChannelId = gameClaimMarkAsDismissed.selectedChannelId;
  const selectedVoiceChannelId = gameClaimMarkAsDismissed.selectedVoiceChannelId;
  const applicationAccountLinkMarkAsDismissed = gameClaimMarkAsDismissed.applicationAccountLinkMarkAsDismissed;
  const startApplicationAccountLinkAuthorization = gameClaimMarkAsDismissed.startApplicationAccountLinkAuthorization;
  const accountLinkApplication = gameClaimMarkAsDismissed.accountLinkApplication;
  const favoritesSuggestionsNoticeHeight = gameClaimMarkAsDismissed.favoritesSuggestionsNoticeHeight;
  const conjureProjects = gameClaimMarkAsDismissed.conjureProjects;
  let openConjureProjectId = gameClaimMarkAsDismissed.openConjureProjectId;
  ({ contentInset, style } = gameClaimMarkAsDismissed);
  if (openConjureProjectId === undefined) {
    openConjureProjectId = null;
  }
  let tmp2 = gameClaimMarkAsDismissed;
  const tmp3 = guildChannels;
  let obj = gameClaimMarkAsDismissed(guildChannels[16]);
  const categoryStyles = obj.useCategoryStyles();
  const tmp5 = guild;
  let tmp6 = guild(guildChannels[17])(guild);
  const bannerHeight = tmp6.bannerHeight;
  const bannerWidth = tmp6.bannerWidth;
  const headerHeight = tmp6.headerHeight;
  const fontScale = tmp6.fontScale;
  const listViewportHeight = tmp6.listViewportHeight;
  let obj2 = selectedVoiceChannelId;
  ({ listTop, listBottom, listPaddingBottom } = tmp6);
  const ref = selectedVoiceChannelId.useRef(null);
  let obj3 = guild(guildChannels[18]);
  const config = obj3.useConfig({ location: "Channel List" });
  const list = config.list;
  const items = [ref, guildChannels, list];
  const drawDistance = config.drawDistance;
  const effect = selectedVoiceChannelId.useEffect(() => {
    const obj = registerSidebarVisibilityMethods;
    const result = obj.registerFastListChannelVisibilityMethod(ref, guildChannels);
  }, items);
  const sections = guildChannels.getSections(false);
  const id = guild.id;
  let obj4 = gameClaimMarkAsDismissed(guildChannels[20]);
  const externalScrollEventHandler = obj4.useExternalScrollEventHandler({ id });
  const obj5 = gameClaimMarkAsDismissed(guildChannels[21]);
  const isHomeDrawerEnabled = obj5.useIsHomeDrawerEnabled();
  const items1 = [guildChannels, guild, headerHeight];
  const callback = selectedVoiceChannelId.useCallback(() => {
    const state = favoritesSuggestionsNoticeHeight.getState();
    state.noteInteraction();
  }, []);
  const items2 = [guild, bannerHeight, bannerWidth];
  const callback1 = selectedVoiceChannelId.useCallback((fastList) => {
    const obj = { fastList, guildChannels, guild, headerHeight };
    return authStore3(ChannelsUnreadBarsDefault, obj);
  }, items1);
  const callback2 = selectedVoiceChannelId.useCallback((scrollPosValue) => {
    const obj = { guild, scrollPosition: scrollPosValue.scrollPosValue, bannerHeight, bannerWidth };
    return authStore3(RedesignGuildHeaderDefault, obj, guild.id);
  }, items2);
  const callback3 = selectedVoiceChannelId.useCallback(() => {
    const obj = gameClaimMarkAsDismissed(guildChannels[24]);
    const result = obj.logChannelListEndReached();
  }, []);
  const obj6 = gameClaimMarkAsDismissed(guildChannels[25]);
  const recentlyActiveChannelsEnabled = obj6.useRecentlyActiveChannelsEnabled();
  const items3 = [categoryStyles];
  const items4 = [guild.id];
  const obj7 = gameClaimMarkAsDismissed(guildChannels[26]);
  const stateFromStores = obj7.useStateFromStores(items3, () => SortedVoiceStateStore.getVoiceStates(guild.id), items4);
  const obj8 = gameClaimMarkAsDismissed(guildChannels[27]);
  const optInEnabledForGuild = obj8.useOptInEnabledForGuild(guild.id);
  const obj9 = gameClaimMarkAsDismissed(guildChannels[28]);
  const guildLiveChannelNoticeInfo = obj9.useGuildLiveChannelNoticeInfo(guild.id);
  const obj10 = gameClaimMarkAsDismissed(guildChannels[29]);
  const scaledLiveChannelNoticeHeight = obj10.getScaledLiveChannelNoticeHeight(fontScale, guildLiveChannelNoticeInfo);
  const obj11 = gameClaimMarkAsDismissed(guildChannels[12]);
  navigation = obj11.useNavigation();
  const items5 = [navigation, ref];
  const effect1 = selectedVoiceChannelId.useEffect(() => {
    let closure_1;
    let c0 = -1;
    navigation = navigation.addListener("tabPress", (arg0) => {
      let focused;
      let timeout = arg0;
      const obj = ref(guildChannels[13]);
      if (null != obj.coerceGuildsRoute(navigation(guildChannels[14])())) {
        let tmp = timeout;
        if (-1 === timeout) {
          const _clearTimeout2 = clearTimeout;
          clearTimeout(timeout);
          const _setTimeout = setTimeout;
          timeout = setTimeout(() => {
            clearTimeout(c0);
            c0 = -1;
            const defaultPrevented = focused.isFocused();
            const animationFrame = requestAnimationFrame(() => {
              let tmp = closure_0;
              const useReducedMotion = startApplicationAccountLinkAuthorization.useReducedMotion;
              if (closure_0) {
                tmp = !defaultPrevented.defaultPrevented;
              }
              if (tmp) {
                tmp = null != ref.current;
              }
              if (tmp) {
                const current = ref.current;
                current.scrollToTop(!useReducedMotion);
              }
            });
          }, 300);
        } else {
          const _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = -1;
        }
      }
    });
    return () => {
      closure_1();
    };
  }, items5);
  const items6 = [guildChannels, sections];
  const callback4 = selectedVoiceChannelId.useCallback((arg0) => {
    const diff = arg0 - 1;
    let tmp2 = diff;
    if (arg0 <= ChannelListState.SECTION_INDEX_FIRST_NAMED_CATEGORY) {
      tmp2 = diff;
      if (0 <= diff) {
        let tmp4 = diff;
        tmp2 = diff;
        if (sections[diff] <= 0) {
          const diff1 = tmp4 - 1;
          tmp2 = diff1;
          while (0 <= diff1) {
            tmp4 = diff1;
            tmp2 = diff1;
            if (sections[diff1] > 0) {
              break;
            }
          }
        }
      }
    }
    let tmp7 = -1 !== tmp2;
    if (-1 !== tmp2) {
      const obj = renderRedesignChannelListItem;
      tmp7 = !obj.getChannelListSectionHasFooterDivider(guildChannels, tmp2);
    }
    return tmp7;
  }, items6);
  let num;
  if (conjureProjects != null) {
    num = conjureProjects.length;
  }
  if (num == null) {
    num = 0;
  }
  const items7 = [guildChannels, fontScale, stateFromStores, scaledLiveChannelNoticeHeight, favoritesSuggestionsNoticeHeight, listViewportHeight, num];
  const items8 = [guildChannels, selectedChannelId, guild, gameClaimMarkAsDismissed, applicationAccountLinkMarkAsDismissed, startApplicationAccountLinkAuthorization, accountLinkApplication, conjureProjects, openConjureProjectId];
  const callback5 = obj2.useCallback((section, row) => {
    const obj = renderRedesignChannelListItem;
    const obj2 = { guildChannels, section, row, fontScale, voiceStates: stateFromStores, liveChannelNoticeHeight: scaledLiveChannelNoticeHeight, favoritesSuggestionsNoticeHeight, listViewportHeight, conjureProjectCount: num };
    const channelListItemSize = obj.getChannelListItemSize(obj2);
    return roundToNearestPixelDefault(channelListItemSize);
  }, items7);
  const items9 = [guildChannels, fontScale, callback4];
  const callback6 = obj2.useCallback((section, row) => {
    let obj2;
    let obj3;
    const obj = { children: obj2.renderChannelListItem(obj3) };
    obj2 = renderRedesignChannelListItem;
    obj3 = { guildChannels, section, row, selectedChannelId, guild, gameClaimMarkAsDismissed, applicationAccountLinkMarkAsDismissed, startApplicationAccountLinkAuthorization, accountLinkApplication, conjureProjects, openConjureProjectId };
    return authStore3(View, obj);
  }, items8);
  const items10 = [guildChannels, recentlyActiveChannelsEnabled, callback4, categoryStyles];
  const callback7 = obj2.useCallback((section) => {
    const obj = renderRedesignChannelListItem;
    const channelListSectionHeaderSize = obj.getChannelListSectionHeaderSize(guildChannels, section, fontScale, callback4(section));
    return roundToNearestPixelDefault(channelListSectionHeaderSize);
  }, items9);
  const items11 = [guildChannels, optInEnabledForGuild, stateFromStores, selectedChannelId, selectedVoiceChannelId];
  const callback8 = obj2.useCallback((section) => {
    const obj = renderRedesignChannelListItem;
    const obj2 = { children: obj.renderChannelListSectionHeader(guildChannels, section, recentlyActiveChannelsEnabled, callback4(section), categoryStyles) };
    return authStore3(View, obj2);
  }, items10);
  const items12 = [guildChannels, optInEnabledForGuild, stateFromStores, selectedChannelId, selectedVoiceChannelId];
  const callback9 = obj2.useCallback((section) => {
    const obj = renderRedesignChannelListItem;
    const obj2 = { guildChannels, section, optInChannelsEnabled: optInEnabledForGuild, voiceStates: stateFromStores, selectedChannelId, selectedVoiceChannelId };
    const result = obj.calculateVoiceSummary(obj2);
    const obj3 = renderRedesignChannelListItem;
    const channelListSectionFooterSize = obj3.getChannelListSectionFooterSize(guildChannels, section, result);
    return roundToNearestPixelDefault(channelListSectionFooterSize);
  }, items11);
  const items13 = [sections];
  const callback10 = obj2.useCallback((section) => {
    const obj = renderRedesignChannelListItem;
    const obj2 = { guildChannels, section, optInChannelsEnabled: optInEnabledForGuild, voiceStates: stateFromStores, selectedChannelId, selectedVoiceChannelId };
    const result = obj.calculateVoiceSummary(obj2);
    const obj3 = renderRedesignChannelListItem;
    const obj4 = { children: obj3.renderChannelListSectionFooter(guildChannels, section, ref, result) };
    return authStore3(View, obj4);
  }, items12);
  const items14 = [guildChannels];
  const memo = obj2.useMemo(() => 0 === sections.reduce((acc, item) => acc + item, 0), items13);
  const callback11 = obj2.useCallback((arg0, arg1, arg2) => {
    const obj = renderRedesignChannelListItem;
    return obj.getFastListRecyclerKey(guildChannels, arg0, arg1, arg2);
  }, items14);
  const context = obj2.useContext(tmp5(tmp3[33]));
  const tmp2Result = tmp2(tmp3[34]);
  const youBarTotalHeight = tmp2Result.useYouBarTotalHeight(16);
  const obj12 = { endReachedThreshold: listBottom + listPaddingBottom, getItemSize: callback5, getRecyclerKey: callback11, getSectionFooterSize: callback9, getSectionHeaderSize: callback7, headerSize: listTop, initialScrollItem: row, initialScrollSection: section, insetEnd: youBarTotalHeight, listViewportHeight, onEndReached: callback3, onScroll: tmp42, onScrollWorklet: externalScrollEventHandler, renderAccessory: callback1, renderHeader: callback2, renderItem: callback6, renderSectionFooter: callback10, renderSectionHeader: callback8, scrollIndicatorInsetBottom: youBarTotalHeight1, sections, waitFor: context };
  const tmp2Result4 = tmp2(tmp3[34]);
  youBarTotalHeight1 = tmp2Result4.useYouBarTotalHeight(-16);
  row = undefined;
  const tmp2Result5 = tmp2(tmp3[15]);
  if (!tmp2Result5.isGameCommunityServerPreview(id)) {
    const first = selectedChannelId(guildChannels.getSectionRowsFromChannel(selectedChannelId), 1)[0];
    if (null != first) {
      if (null != first.row) {
        if (first.row >= 0) {
          if (first.section >= 0) {
            row = first.row;
          }
        }
      }
    }
  }
  section = undefined;
  const tmp2Result6 = tmp2(tmp3[15]);
  if (!tmp2Result6.isGameCommunityServerPreview(id)) {
    const first1 = selectedChannelId(guildChannels.getSectionRowsFromChannel(selectedChannelId), 1)[0];
    if (null != first1) {
      if (null != first1.row) {
        if (first1.row >= 0) {
          if (first1.section >= 0) {
            section = first1.section;
          }
        }
      }
    }
  }
  tmp42 = undefined;
  if (isHomeDrawerEnabled) {
    tmp42 = callback;
  }
  const obj13 = { profile: tmp2(tmp3[35]).Profiles.Channels, children: listViewportHeight(LayerScope, obj17) };
  const tmp5Result = tmp5(tmp3[35]);
  LayerScope = tmp2(tmp3[36]).LayerScope;
  const obj14 = { style, contentInset, children: items15 };
  items15 = [, ];
  const tmp5Result3 = tmp5(tmp3[37]);
  items15[0] = listViewportHeight(tmp5(tmp3[38]), { guild });
  const tmp45 = ref;
  if (memo) {
    const obj15 = { guild };
    tmp43Result = tmp43(tmp5(tmp3[39]), obj15);
  } else {
    const obj16 = { ref, drawDistanceMode: drawDistance };
    const tmp5Result4 = tmp5("legend" === list ? tmp3[40] : tmp3[41]);
    const merged = Object.assign(obj12);
    tmp43Result = tmp43(tmp5Result4, obj16, guild.id);
  }
  items15[1] = tmp43Result;
  obj17 = { children: tmp45(tmp5Result3, obj14) };
  return listViewportHeight(tmp5Result, obj13);
});
const memoResult1 = react.memo(function ChannelsWithInstrumentation(arg0) {
  const obj = useHomeDrawerGesture;
  const obj2 = {};
  const doesLandOnHomeDrawer = obj.useDoesLandOnHomeDrawer();
  const merged = Object.assign(arg0);
  const children = [authStore3(ChannelsWrapper, obj2), ];
  let tmp6Result = null;
  const tmp4 = authStore4;
  const tmp5 = closure_18;
  const tmp6 = authStore3;
  if (!doesLandOnHomeDrawer) {
    tmp6Result = tmp6(TTIFirstContentfulPaint.TTIFirstContentfulPaint, { label: "channel-list", checkFocusedScreen: "guilds" });
  }
  children[1] = tmp6Result;
  return tmp4(tmp5, { children });
});
let result = size.fileFinishedImporting("modules/channel_list_v2/native/RedesignChannelList.tsx");

export default memoResult1;
export const ChannelList = memoResult;
