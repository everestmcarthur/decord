// Module ID: 17387
// Function ID: 17388
// Name: QuestServerBlock
// Dependencies: [32, 19, 17, 1389, 1071, 21, 5307, 575, 5817, 8429, 8772, 8175, 5179, 1416, 504, 5826, 6022, 6772, 9465, 1113, 2]
// Exports: default

// Module 17387 (QuestServerBlock)
import nativeDefault from "native" /* 575 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5179 */;
import useToken from "useToken" /* 5817 */;
import Text_Text from "Text/Text" /* 5826 */;
import FastImageDefault from "FastImage" /* 6022 */;
import GuildIconDefault from "GuildIcon" /* 6772 */;
import inlineStyles from "inlineStyles" /* 8175 */;
import _modDef8429 from "module_8429" /* 8429 */;
import useAvatarColorDefault from "useAvatarColor" /* 8772 */;
import GuildBadgeV2Default from "GuildBadgeV2" /* 9465 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let unpackModuleId;
function IconGlow(iconUrl) {
  let h;
  let items;
  let items1;
  let items2;
  let items3;
  let min;
  let obj4;
  let s;
  iconUrl = iconUrl.iconUrl;
  const tmp = closure_12(false);
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.CARD_BACKGROUND_DEFAULT);
  const tmp3 = _modDef8429;
  const tmp3Result = tmp3(useAvatarColorDefault(iconUrl, token));
  ({ h, s } = tmp3Result.toHsl());
  const obj2 = { h, s: Math.min(s, 0.5), l: min(obj4.toHsl().l, 0.8) };
  tmp3Result.toHsl();
  min = Math.min;
  const tmp5 = _modDef8429;
  obj4 = _modDef8429(token);
  const tmp5Result = tmp5(obj2);
  const toHexStringResult = tmp5Result.toHexString();
  const id = react.useId();
  const id1 = react.useId();
  size = { style: tmp.glow, width: "100%", height: 72, accessible: false, importantForAccessibility: "no-hide-descendants", children: items3 };
  const Svg = inlineStyles.Svg;
  const obj3 = { children: items1 };
  const Defs = inlineStyles.Defs;
  const obj5 = { id, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: items };
  const RadialGradient = inlineStyles.RadialGradient;
  items = [authStore(inlineStyles.Stop, { offset: "0", stopColor: toHexStringResult, stopOpacity: 0.45 }), authStore(inlineStyles.Stop, { offset: "1", stopColor: toHexStringResult, stopOpacity: 0 })];
  items1 = [unpackModuleId(RadialGradient, obj5), ];
  const obj6 = { id: id1, cx: "50%", cy: "0%", rx: "45%", ry: "100%", gradientUnits: "objectBoundingBox", children: items2 };
  const RadialGradient2 = inlineStyles.RadialGradient;
  items2 = [authStore(inlineStyles.Stop, { offset: "0", stopColor: "#808080", stopOpacity: 0.06 }), authStore(inlineStyles.Stop, { offset: "1", stopColor: "#808080", stopOpacity: 0 })];
  items1[1] = unpackModuleId(RadialGradient2, obj6);
  items3 = [unpackModuleId(Defs, obj3), , ];
  const size1 = { width: "100%", height: "100%", fill: "url(#" + id1 + ")" };
  const Rect = inlineStyles.Rect;
  items3[1] = authStore(Rect, size1);
  const size2 = { width: "100%", height: "100%", fill: "url(#" + id + ")" };
  const Rect2 = inlineStyles.Rect;
  items3[2] = authStore(Rect2, size2);
  return unpackModuleId(Svg, size);
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ Fonts: metroImportAll, GuildFeatures: c9 } = Constants);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles((arg0) => {
  let PX_24;
  let obj5;
  let rect;
  let size1;
  let size2;
  let size3;
  const obj = { tile: { borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" }, banner: { position: "absolute", top: 0, left: 0, right: 0, height: 100, resizeMode: "cover" }, body: { paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 }, icon: { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE }, name: obj5, description: { fontSize: 15 }, countText: { fontSize: 13 }, nameRow: { flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" }, badge: size, footer: { marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, justifyContent: "center" }, footerLine: { position: "absolute", top: 0, left: 0 }, counts: { flexDirection: "row", flexWrap: "wrap", rowGap: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_16 }, count: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, dot: size1, onlineDot: { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE }, member: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, avatars: { flexDirection: "row", alignItems: "center" }, smallIcon: { borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE }, avatar: size2, avatarImage: size3, glow: rect, edge: hasOwnProperty.absoluteFillObject };
  ({ borderRadius: nativeDefault.space.PX_20, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, overflow: "hidden" });
  const space = nativeDefault.space;
  const tmp3 = arg0;
  if (tmp3) {
    PX_24 = space.PX_80 - tmp(575).space.PX_6;
  } else {
    PX_24 = space.PX_24;
  }
  ({ paddingTop: PX_24, paddingHorizontal: nativeDefault.space.PX_20, gap: nativeDefault.space.PX_10 + nativeDefault.space.PX_4 });
  obj5 = { flexShrink: 1, fontSize: 18, fontFamily: metroImportAll.PRIMARY_BOLD };
  ({ borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE });
  ({ flexDirection: "row", gap: nativeDefault.space.PX_6, alignItems: "center" });
  size = { width: tmp(575).space.PX_16, height: tmp(575).space.PX_16 };
  ({ marginTop: nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_10 + nativeDefault.space.PX_4, justifyContent: "center" });
  ({ flexDirection: "row", flexWrap: "wrap", rowGap: nativeDefault.space.PX_4, columnGap: nativeDefault.space.PX_16 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
  size1 = { width: tmp(575).space.PX_8, height: tmp(575).space.PX_8, borderRadius: tmp(575).radii.round, backgroundColor: tmp(575).colors.TEXT_MUTED };
  ({ backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ borderRadius: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE });
  size2 = { width: tmp(575).space.PX_32, height: tmp(575).space.PX_32, marginLeft: -tmp(575).space.PX_12 };
  size3 = { position: "absolute", top: -3, left: -3, width: tmp(575).space.PX_32 + 6, height: tmp(575).space.PX_32 + 6, borderRadius: tmp(575).radii.round, borderWidth: 3, borderColor: tmp(575).colors.CARD_BACKGROUND_DEFAULT };
  rect = { position: "absolute", top: 0, left: 0, right: 0, height: tmp(575).space.PX_64 + tmp(575).space.PX_8 };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/QuestServerBlock.tsx");

export default function QuestServerBlock(profile) {
  let LinearGradient;
  let RadialGradient;
  let _undefined;
  let c2;
  let countText;
  let currentUser;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items10;
  let items12;
  let items13;
  let items15;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let joined;
  let obj12;
  let obj16;
  let obj22;
  let obj29;
  let obj37;
  let obj40;
  let obj43;
  let obj45;
  let obj48;
  let showBanner;
  let tmp19;
  let tmp31;
  let tmp7Result;
  let tmp7Result5;
  let tmp7Result6;
  profile = profile.profile;
  importDefault = undefined;
  dependencyMap = undefined;
  let obj = react;
  const items = [profile];
  ({ joined, showBanner } = profile);
  const memo = react.useMemo(() => {
    const obj = GuildRecordUtils;
    return obj.fromGuildProfile(profile);
  }, items);
  let guildDiscoverySplashURL = null;
  if (showBanner) {
    const features = memo.features;
    guildDiscoverySplashURL = null;
    if (features.has(constants2.DISCOVERABLE)) {
      guildDiscoverySplashURL = null;
      if (null != profile.customBanner) {
        const obj5 = { id: null, splash: null, size: 1024 };
        ({ id: obj3.id, customBanner: obj3.splash } = profile);
        const obj2 = AvatarUtilsDefault;
        guildDiscoverySplashURL = obj2.getGuildDiscoverySplashURL(obj5);
      }
    }
  }
  const tmp6 = closure_12(null != guildDiscoverySplashURL);
  importDefault = tmp6;
  const obj4 = AvatarUtilsDefault;
  const obj9 = { id: profile.id, icon: profile.icon, size: 64 };
  const guildIconURL = obj4.getGuildIconURL(obj9);
  const items1 = [UserStore];
  const obj6 = profile(504);
  const stateFromStores = obj6.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj7 = profile(5817);
  const token = obj7.useToken(nativeDefault.colors.BORDER_STRONG);
  const obj8 = profile(5817);
  const token1 = obj8.useToken(nativeDefault.colors.BORDER_SUBTLE);
  const id = obj.useId();
  const id1 = obj.useId();
  [size, c2] = obj.useState({ width: 0, height: 0 });
  const obj10 = {
    style: tmp6.tile,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout);
    },
    children: items2
  };
  _slicedToArray(obj.useState({ width: 0, height: 0 }), 2);
  if (null != guildDiscoverySplashURL) {
    const obj11 = { source: obj12, style: tmp6.banner, accessible: false, importantForAccessibility: "no-hide-descendants" };
    obj12 = { uri: guildDiscoverySplashURL };
    tmp19 = closure_10(tmp7(6022), obj11);
  } else {
    tmp19 = null != profile.icon && null != guildIconURL;
    if (tmp19) {
      const obj14 = { iconUrl: guildIconURL };
      tmp19 = closure_10(IconGlow, obj14);
    }
  }
  items2 = [tmp19, , , ];
  let tmp17Result = size.width > 0 && size.height > 0;
  if (tmp17Result) {
    const size1 = { style: tmp6.edge, width: null, height: null, accessible: false, importantForAccessibility: "no-hide-descendants", children: items4 };
    ({ width: obj13.width, height: obj13.height } = size);
    const Svg = tmp10(8175).Svg;
    const obj15 = { children: closure_11(RadialGradient, obj16) };
    const Defs = tmp10(8175).Defs;
    obj16 = { id, cx: "50%", cy: "0%", rx: "75%", ry: "55%", children: items3 };
    RadialGradient = tmp10(8175).RadialGradient;
    const obj17 = { offset: "0", stopColor: token, stopOpacity: 0.5 };
    items3 = [closure_10(profile(8175).Stop, obj17), , ];
    const obj18 = { offset: "0.6", stopColor: token, stopOpacity: 0.2 };
    items3[1] = closure_10(profile(8175).Stop, obj18);
    const obj19 = { offset: "1", stopColor: token, stopOpacity: 0 };
    items3[2] = closure_10(profile(8175).Stop, obj19);
    items4 = [closure_10(Defs, obj15), , ];
    const size2 = { x: 0.5, y: 0.5, width: Math.max(0, size.width - 1), height: Math.max(0, size.height - 1), rx: nativeDefault.space.PX_20 - 0.5, stroke: token1, strokeWidth: 1, fill: "none" };
    const _Math = Math;
    const Rect = tmp10(8175).Rect;
    const _Math2 = Math;
    items4[1] = closure_10(Rect, size2);
    const size3 = { x: 0.5, y: 0.5, width: Math.max(0, size.width - 1), height: Math.max(0, size.height - 1), rx: nativeDefault.space.PX_20 - 0.5, stroke: "url(#" + id + ")", strokeWidth: 1, fill: "none" };
    const _Math3 = Math;
    const Rect2 = tmp10(8175).Rect;
    const _Math4 = Math;
    const _HermesInternal = HermesInternal;
    items4[2] = closure_10(Rect2, size3);
    tmp17Result = tmp17(Svg, size1);
  }
  items2[1] = tmp17Result;
  const obj20 = { style: tmp6.body, children: items5 };
  const obj21 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_10(tmp7Result, obj22) };
  obj22 = { icon: guildIconURL, size: profile(6772).GuildIconSizes.LARGE, value: profile.name, selected: false, style: tmp6.icon };
  tmp7Result = GuildIconDefault;
  items5 = [closure_10(closure_6, obj21), , ];
  const obj23 = { style: tmp6.nameRow, children: items6 };
  items6 = [, ];
  const obj24 = { variant: "heading-lg/semibold", color: "text-strong", lineClamp: 2, style: tmp6.name, children: profile.name };
  items6[0] = closure_10(profile(5826).Text, obj24);
  const obj25 = { guild: memo, style: tmp6.badge };
  items6[1] = closure_10(GuildBadgeV2Default, obj25);
  items5[1] = closure_11(closure_6, obj23);
  let tmp26Result = "" !== profile.description;
  if (tmp26Result) {
    const obj26 = { variant: "body-md/normal", color: "text-subtle", lineClamp: 3, style: tmp6.description, children: profile.description };
    tmp26Result = tmp26(tmp10(5826).Text, obj26);
  }
  items5[2] = tmp26Result;
  items2[2] = closure_11(closure_6, obj20);
  let tmp17Result2 = size.width > 0;
  const obj27 = { style: tmp6.footer, children: items9 };
  if (tmp17Result2) {
    const size4 = { style: tmp6.footerLine, width: size.width, height: 1, accessible: false, importantForAccessibility: "no-hide-descendants", children: items8 };
    const Svg2 = tmp10(8175).Svg;
    const obj28 = { children: closure_11(LinearGradient, obj29) };
    const Defs2 = tmp10(8175).Defs;
    obj29 = { id: id1, x1: "0", y1: "0", x2: "1", y2: "0", children: items7 };
    LinearGradient = tmp10(8175).LinearGradient;
    const obj30 = { offset: "0", stopColor: token1, stopOpacity: 0 };
    items7 = [closure_10(profile(8175).Stop, obj30), , ];
    const obj31 = { offset: "0.5", stopColor: token1, stopOpacity: 0.6 };
    items7[1] = closure_10(profile(8175).Stop, obj31);
    const obj32 = { offset: "1", stopColor: token1, stopOpacity: 0 };
    items7[2] = closure_10(profile(8175).Stop, obj32);
    items8 = [closure_10(Defs2, obj28), ];
    const size5 = { width: "100%", height: 0.3, fill: "url(#" + id1 + ")" };
    const _HermesInternal2 = HermesInternal;
    const Rect3 = tmp10(8175).Rect;
    items8[1] = closure_10(Rect3, size5);
    tmp17Result2 = tmp17(Svg2, size4);
  }
  items9 = [tmp17Result2, ];
  const obj33 = { style: null, children: null };
  if (joined) {
    obj33.style = tmp6.member;
    const obj34 = { style: tmp6.avatars, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items10 };
    const obj35 = { icon: guildIconURL, size: profile(6772).GuildIconSizes.SMALL_32, value: profile.name, selected: false, style: tmp6.smallIcon };
    const tmp7Result4 = GuildIconDefault;
    items10 = [closure_10(tmp7Result4, obj35), ];
    let tmp26Result2 = null != stateFromStores;
    if (tmp26Result2) {
      const obj36 = { style: tmp6.avatar, children: closure_10(tmp7Result5, obj37) };
      obj37 = { source: tmp7Result6.getUserAvatarSource(stateFromStores, false, 32), style: tmp6.avatarImage };
      tmp7Result5 = FastImageDefault;
      tmp7Result6 = AvatarUtilsDefault;
      tmp26Result2 = tmp26(tmp18, obj36);
    }
    items10[1] = tmp26Result2;
    const items11 = [closure_11(closure_6, obj34), ];
    const obj38 = { variant: "body-sm/semibold", color: "text-feedback-positive", lineClamp: 1, children: intl5.string(profile(1113).t.IlqtL9) };
    const Text3 = tmp10(5826).Text;
    intl5 = tmp10(1113).intl;
    items11[1] = closure_10(Text3, obj38);
    obj33.children = items11;
    tmp31 = obj33;
  } else {
    function renderCount(children) {
      const obj = { variant: "body-xs/semibold", color: "text-default", style: countText.countText, children };
      return authStore(Text_Text.Text, obj);
    }
    obj33.style = tmp6.counts;
    const obj39 = { style: tmp6.count, accessible: true, accessibilityLabel: intl.formatToPlainString(profile(1113).t["LC+S+m"], obj40), children: items13 };
    intl = tmp10(1113).intl;
    const obj41 = { style: items12 };
    items12 = [, ];
    obj40 = { membersOnline: profile.onlineCount };
    ({ dot: arr11[0], onlineDot: arr11[1] } = tmp6);
    items13 = [closure_10(closure_6, obj41), ];
    const obj42 = { variant: "body-xs/medium", color: "text-muted", style: tmp6.countText, children: intl2.format(profile(1113).t["4q108g"], obj43) };
    const Text = tmp10(5826).Text;
    intl2 = tmp10(1113).intl;
    obj43 = { count: profile.onlineCount, countHook: renderCount };
    items13[1] = closure_10(Text, obj42);
    const items14 = [closure_11(closure_6, obj39), ];
    const obj44 = { style: tmp6.count, accessible: true, accessibilityLabel: intl3.formatToPlainString(profile(1113).t.zRl6XR, obj45), children: items15 };
    intl3 = tmp10(1113).intl;
    obj45 = { count: profile.memberCount };
    const obj46 = { style: tmp6.dot };
    items15 = [closure_10(closure_6, obj46), ];
    const obj47 = { variant: "body-xs/medium", color: "text-muted", style: tmp6.countText, children: intl4.format(profile(1113).t["1DuiGd"], obj48) };
    const Text2 = tmp10(5826).Text;
    intl4 = tmp10(1113).intl;
    obj48 = { count: profile.memberCount, countHook: renderCount };
    items15[1] = closure_10(Text2, obj47);
    items14[1] = closure_11(closure_6, obj44);
    obj33.children = items14;
    tmp31 = obj33;
  }
  items9[1] = closure_11(closure_6, tmp31);
  items2[3] = closure_11(closure_6, obj27);
  return closure_11(closure_6, obj10);
};
