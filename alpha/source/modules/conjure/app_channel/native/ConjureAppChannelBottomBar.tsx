// Module ID: 20015
// Function ID: 20016
// Name: ConjureAppChannelBottomBar
// Dependencies: [19, 17, 9311, 1071, 21, 575, 1383, 5398, 1510, 7907, 14498, 7908, 6023, 13821, 1114, 4499, 9309, 15300, 14944, 15333, 9310, 14469, 7055, 7107, 1662, 8012, 7032, 5926, 10252, 11373, 6962, 1189, 9298, 2]
// Exports: default

// Module 20015 (ConjureAppChannelBottomBar)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Pressables from "Pressables" /* 7032 */;
import openChannelSecondaryViewChatDefault from "openChannelSecondaryViewChat" /* 9310 */;
import AppChannelChatPanelStore from "AppChannelChatPanelStore" /* 9311 */;
import ArrowsUpDownIcon from "ArrowsUpDownIcon" /* 13821 */;
import closeAndExitAppChannelDefault from "closeAndExitAppChannel" /* 14469 */;
import conjureHeaderOverlayBridge from "conjureHeaderOverlayBridge" /* 14944 */;
import openConjureAppChannelSheetDefault from "openConjureAppChannelSheet" /* 15333 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let size;
let tmp4;
const Text_Text = tmp4(5926);
({ ScrollView: closure_4, View: hasOwnProperty } = react_native);
let closure_6 = AppChannelChatPanelStore.canShowAppChannelBottomBarChatButton;
({ ChannelTypes: metroImportDefault, ME: metroImportAll } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
const PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let closure_12 = createStyles.createStyles((arg0, left) => {
  let maxResult;
  let rect;
  const _Math = Math;
  const obj = { flexShrink: 0, width: "100%", paddingTop: nativeDefault.space.PX_12, paddingBottom: maxResult + PX_12, paddingLeft: nativeDefault.space.PX_16, paddingRight: nativeDefault.space.PX_16 };
  const obj2 = PlatformUtils;
  const isIOSResult = obj2.isIOS();
  const space = nativeDefault.space;
  if (isIOSResult) {
    const diff = arg0 - space.PX_20;
    maxResult = max(diff, tmp(575).space.PX_8);
  } else {
    maxResult = max(arg0, space.PX_8);
  }
  const obj3 = { bar: obj, identityButton: rect };
  rect = { position: "absolute", top: 0, bottom: 0, left, right: left, alignItems: "center", justifyContent: "center", paddingHorizontal: tmp(575).space.PX_4 };
  return obj3;
});
createStyles = createStyles_mod;
let obj = { row: { position: "relative", minHeight: 44, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, sideSlot: obj2, rightSlot: { justifyContent: "flex-end" }, squircleButton: size, titleRow: obj3, appName: { flexShrink: 1 }, unreadBadge: { position: "absolute", top: -3, right: -3 }, unreadBadgeMask: obj4, mentionBadge: { position: "absolute", top: -6, right: -6 }, viewTabs: obj5, viewTabsContent: obj6, viewPill: obj7, viewPillSelected: obj8 };
obj2 = { minWidth: 44, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { position: "relative", width: 44, height: 44, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, alignItems: "center", justifyContent: "center" };
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_4, maxWidth: "100%" };
obj4 = { color: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { marginBottom: nativeDefault.space.PX_8 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_4, flexGrow: 1, justifyContent: "center" };
obj7 = { minHeight: nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, alignItems: "center", justifyContent: "center" };
obj8 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, borderColor: nativeDefault.colors.BORDER_STRONG };
let closure_13 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureAppChannelBottomBar.tsx");

export default function ConjureAppChannelBottomBar(channel) {
  let PressableOpacity;
  let accessibilityLabel;
  let closure_5;
  let formatToPlainString;
  let hasUnread;
  let iframeId;
  let intl2;
  let intl4;
  let intl6;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let mentionCount;
  let obj10;
  let obj11;
  let obj19;
  let obj6;
  let onSelectView;
  let safeAreaBottom;
  let viewTargets;
  let vlRbjR;
  channel = channel.channel;
  const frameId = channel.frameId;
  const safeAreaTop = channel.safeAreaTop;
  const onMinimize = channel.onMinimize;
  let flag = channel.isNavigationScreen;
  ({ iframeId, safeAreaBottom } = channel);
  if (flag === undefined) {
    flag = true;
  }
  ({ viewTargets, activeViewKey: closure_5, onSelectView } = channel);
  const onReorderViews = channel.onReorderViews;
  const onSwipeZoneChange = channel.onSwipeZoneChange;
  let name;
  closure_12 = undefined;
  let ref;
  let ref2;
  let ref3;
  let callback;
  let length;
  let onPress;
  const animatedStyle = channel.animatedStyle;
  let tmp = ref();
  let closure_9 = tmp;
  let tmp2 = channel;
  let obj = channel(safeAreaTop[8]);
  navigation = obj.useNavigation();
  let obj2 = channel(safeAreaTop[9]);
  const appChannelApplication = obj2.useAppChannelApplication(channel);
  let tmp9 = tmp8;
  const tmp7 = frameId(safeAreaTop[10])(channel);
  if (channel.type === onReorderViews.DM) {
    const tmp2Result = tmp2(safeAreaTop[11]);
    tmp9 = !tmp2Result.isDMAppChannelOpenedFromPin(channel.id);
  }
  const tmp10 = onSelectView(channel, tmp7);
  let str = tmp6(tmp3[12])(channel);
  name = undefined;
  if (appChannelApplication != null) {
    name = appChannelApplication.name;
  }
  if (name == null) {
    name = str;
  }
  let tmp12 = null != viewTargets;
  if (tmp12) {
    tmp12 = viewTargets.length > 1;
  }
  if (tmp12) {
    tmp12 = null != onSelectView;
  }
  closure_12 = tmp12;
  ref = onMinimize.useRef(null);
  ref2 = onMinimize.useRef(null);
  ref3 = onMinimize.useRef(null);
  let items = [onSwipeZoneChange, tmp12];
  callback = onMinimize.useCallback(() => {
    let height;
    let y;
    if (null != onSwipeZoneChange) {
      if (null != ref.current) {
        ({ y, height } = ref.current);
        if (height > 0) {
          let sum = y;
          if (closure_12) {
            sum = y;
            if (null != ref2.current) {
              sum = y + ref2.current;
            }
          }
          const sum1 = y + height;
          const current = ref3.current;
          const obj = { minY: sum, maxY: sum1 };
          ref3.current = obj;
          tmp(obj);
        }
      }
    }
  }, items);
  const items1 = [callback];
  const effect = onMinimize.useEffect(() => {
    callback();
  }, items1);
  const items2 = [callback];
  const items3 = [callback];
  const callback1 = onMinimize.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    ref.current = { y: layout.y, height: layout.height };
    callback();
  }, items2);
  const items4 = [onReorderViews];
  const callback2 = onMinimize.useCallback((nativeEvent) => {
    ref2.current = nativeEvent.nativeEvent.layout.y;
    callback();
  }, items3);
  length = onMinimize.useMemo(() => {
    let intl;
    let items;
    if (null == onReorderViews) {
      items = [];
    } else {
      const obj = { IconComponent: ArrowsUpDownIcon.ArrowsUpDownIcon, label: intl.string(_modDef4499["i/26hH"]), action: tmp };
      intl = intl7.intl;
      items = [obj];
    }
    return items;
  }, items4);
  let tmp17 = !tmp8;
  if (tmp17) {
    let name1;
    if (appChannelApplication != null) {
      name1 = appChannelApplication.name;
    }
    tmp17 = null != name1;
  }
  if (tmp17) {
    tmp17 = null != str;
  }
  if (tmp17) {
    let str2 = "";
    tmp17 = "" !== str.trim();
  }
  if (tmp17) {
    const str3 = str.toLowerCase();
    let replaced = str3.replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u088F-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDC\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD889-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
    if ("" === replaced) {
      const str5 = str.trim();
      replaced = str5.toLowerCase();
    }
    const str7 = appChannelApplication.name.toLowerCase();
    let replaced1 = str7.replace(/(?:[\0-\/:-@\[-`\{-\xA9\xAB-\xB1\xB4\xB6-\xB8\xBB\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u036F\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482-\u0489\u0530\u0557\u0558\u055A-\u055F\u0589-\u05CF\u05EB-\u05EE\u05F3-\u061F\u064B-\u065F\u066A-\u066D\u0670\u06D4\u06D6-\u06E4\u06E7-\u06ED\u06FD\u06FE\u0700-\u070F\u0711\u0730-\u074C\u07A6-\u07B0\u07B2-\u07BF\u07EB-\u07F3\u07F6-\u07F9\u07FB-\u07FF\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u083F\u0859-\u085F\u086B-\u086F\u0888\u088F-\u089F\u08CA-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962-\u0965\u0970\u0981-\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA-\u09BC\u09BE-\u09CD\u09CF-\u09DB\u09DE\u09E2-\u09E5\u09F2\u09F3\u09FA\u09FB\u09FD-\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A-\u0A58\u0A5D\u0A5F-\u0A65\u0A70\u0A71\u0A75-\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA-\u0ABC\u0ABE-\u0ACF\u0AD1-\u0ADF\u0AE2-\u0AE5\u0AF0-\u0AF8\u0AFA-\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A-\u0B3C\u0B3E-\u0B5B\u0B5E\u0B62-\u0B65\u0B70\u0B78-\u0B82\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BCF\u0BD1-\u0BE5\u0BF3-\u0C04\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C3E-\u0C57\u0C5B\u0C5C\u0C5E\u0C5F\u0C62-\u0C65\u0C70-\u0C77\u0C7F\u0C81-\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA-\u0CBC\u0CBE-\u0CDC\u0CDF\u0CE2-\u0CE5\u0CF0\u0CF3-\u0D03\u0D0D\u0D11\u0D3B\u0D3C\u0D3E-\u0D4D\u0D4F-\u0D53\u0D57\u0D62-\u0D65\u0D79\u0D80-\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DE5\u0DF0-\u0E00\u0E31\u0E34-\u0E3F\u0E47-\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EB1\u0EB4-\u0EBC\u0EBE\u0EBF\u0EC5\u0EC7-\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F1F\u0F34-\u0F3F\u0F48\u0F6D-\u0F87\u0F8D-\u0FFF\u102B-\u103E\u104A-\u104F\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B-\u1368\u137D-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u1712-\u171E\u1732-\u173F\u1752-\u175F\u176D\u1771-\u177F\u17B4-\u17D6\u17D8-\u17DB\u17DD-\u17DF\u17EA-\u17EF\u17FA-\u180F\u181A-\u181F\u1879-\u187F\u1885\u1886\u18A9\u18AB-\u18AF\u18F6-\u18FF\u191F-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DB-\u19FF\u1A17-\u1A1F\u1A55-\u1A7F\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1B04\u1B34-\u1B44\u1B4D-\u1B4F\u1B5A-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BFF\u1C24-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C8B-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CE8\u1CED\u1CF4\u1CF7-\u1CF9\u1CFB-\u1CFF\u1DC0-\u1DFF\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u206F\u2072\u2073\u207A-\u207E\u208A-\u208F\u209D-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A-\u245F\u249C-\u24E9\u2500-\u2775\u2794-\u2BFF\u2CE5-\u2CEA\u2CEF-\u2CF1\u2CF4-\u2CFC\u2CFE\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7F\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF-\u2E2E\u2E30-\u3004\u3008-\u3020\u302A-\u3030\u3036\u3037\u303D-\u3040\u3097-\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u3191\u3196-\u319F\u31C0-\u31EF\u3200-\u321F\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA66F-\uA67E\uA69E\uA69F\uA6F0-\uA716\uA720\uA721\uA789\uA78A\uA7CE\uA7CF\uA7D2\uA7D4\uA7DD-\uA7F1\uA802\uA806\uA80B\uA823-\uA82F\uA836-\uA83F\uA874-\uA881\uA8B4-\uA8CF\uA8DA-\uA8F1\uA8F8-\uA8FA\uA8FC\uA8FF\uA926-\uA92F\uA947-\uA95F\uA97D-\uA983\uA9B3-\uA9CE\uA9DA-\uA9DF\uA9E5\uA9FF\uAA29-\uAA3F\uAA43\uAA4C-\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAC3-\uAADA\uAADE\uAADF\uAAEB-\uAAF1\uAAF5-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABE3-\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB1E\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD06\uDD34-\uDD3F\uDD79-\uDD89\uDD8C-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEE0\uDEFC-\uDEFF\uDF24-\uDF2C\uDF4B-\uDF4F\uDF76-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDD6F\uDD7B\uDD8B\uDD93\uDD96\uDDA2\uDDB2\uDDBA\uDDBD-\uDDBF\uDDF4-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDF7F\uDF86\uDFB1\uDFBB-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56\uDC57\uDC77\uDC78\uDC9F-\uDCA6\uDCB0-\uDCDF\uDCF3\uDCF6-\uDCFA\uDD1C-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBB\uDDD0\uDDD1\uDE01-\uDE0F\uDE14\uDE18\uDE36-\uDE3F\uDE49-\uDE5F\uDE7F\uDEA0-\uDEBF\uDEC8\uDEE5-\uDEEA\uDEF0-\uDEFF\uDF36-\uDF3F\uDF56\uDF57\uDF73-\uDF77\uDF92-\uDFA8\uDFB0-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCF9\uDD24-\uDD2F\uDD3A-\uDD3F\uDD66-\uDD6E\uDD86-\uDE5F\uDE7F\uDEAA-\uDEAF\uDEB2-\uDEC1\uDEC5-\uDEFF\uDF28-\uDF2F\uDF46-\uDF50\uDF55-\uDF6F\uDF82-\uDFAF\uDFCC-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC00-\uDC02\uDC38-\uDC51\uDC70\uDC73\uDC74\uDC76-\uDC82\uDCB0-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDD02\uDD27-\uDD35\uDD40-\uDD43\uDD45\uDD46\uDD48-\uDD4F\uDD73-\uDD75\uDD77-\uDD82\uDDB3-\uDDC0\uDDC5-\uDDCF\uDDDB\uDDDD-\uDDE0\uDDF5-\uDDFF\uDE12\uDE2C-\uDE3E\uDE41-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEDF-\uDEEF\uDEFA-\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A-\uDF3C\uDF3E-\uDF4F\uDF51-\uDF5C\uDF62-\uDF7F\uDF8A\uDF8C\uDF8D\uDF8F\uDFB6\uDFB8-\uDFD0\uDFD2\uDFD4-\uDFFF]|\uD805[\uDC35-\uDC46\uDC4B-\uDC4F\uDC5A-\uDC5E\uDC62-\uDC7F\uDCB0-\uDCC3\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDAF-\uDDD7\uDDDC-\uDDFF\uDE30-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEAB-\uDEB7\uDEB9-\uDEBF\uDECA-\uDECF\uDEE4-\uDEFF\uDF1B-\uDF2F\uDF3C-\uDF3F\uDF47-\uDFFF]|\uD806[\uDC2C-\uDC9F\uDCF3-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD30-\uDD3E\uDD40\uDD42-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD1-\uDDE0\uDDE2\uDDE4-\uDDFF\uDE01-\uDE0A\uDE33-\uDE39\uDE3B-\uDE4F\uDE51-\uDE5B\uDE8A-\uDE9C\uDE9E-\uDEAF\uDEF9-\uDFBF\uDFE1-\uDFEF\uDFFA-\uDFFF]|\uD807[\uDC09\uDC2F-\uDC3F\uDC41-\uDC4F\uDC6D-\uDC71\uDC90-\uDCFF\uDD07\uDD0A\uDD31-\uDD45\uDD47-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8A-\uDD97\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF3-\uDF01\uDF03\uDF11\uDF34-\uDF4F\uDF5A-\uDFAF\uDFB1-\uDFBF\uDFD5-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD812-\uD817\uD819\uD824-\uD82A\uD82D\uD82E\uD830-\uD832\uD836\uD83D\uD83F\uD87C\uD87D\uD87F\uD889-\uDBFF][\uDC00-\uDFFF]|\uD80B[\uDC00-\uDF8F\uDFF1-\uDFFF]|\uD80D[\uDC30-\uDC40\uDC47-\uDC5F]|\uD810[\uDFFB-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD818[\uDC00-\uDCFF\uDD1E-\uDD2F\uDD3A-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDE6F\uDEBF\uDECA-\uDECF\uDEEE-\uDEFF\uDF30-\uDF3F\uDF44-\uDF4F\uDF5A\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDD3F\uDD6D-\uDD6F\uDD7A-\uDE3F\uDE97-\uDEFF\uDF4B-\uDF4F\uDF51-\uDF92\uDFA0-\uDFDF\uDFE2\uDFE4-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFE\uDD09-\uDFFF]|\uD82B[\uDC00-\uDFEF\uDFF4\uDFFC\uDFFF]|\uD82C[\uDD23-\uDD31\uDD33-\uDD4F\uDD53\uDD54\uDD56-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDFFF]|\uD833[\uDC00-\uDCEF\uDCFA-\uDFFF]|\uD834[\uDC00-\uDEBF\uDED4-\uDEDF\uDEF4-\uDF5F\uDF79-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD837[\uDC00-\uDEFF\uDF1F-\uDF24\uDF2B-\uDFFF]|\uD838[\uDC00-\uDC2F\uDC6E-\uDCFF\uDD2D-\uDD36\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDE8F\uDEAE-\uDEBF\uDEEC-\uDEEF\uDEFA-\uDFFF]|\uD839[\uDC00-\uDCCF\uDCEC-\uDCEF\uDCFA-\uDDCF\uDDEE\uDDEF\uDDFB-\uDFDF\uDFE7\uDFEC\uDFEF\uDFFF]|\uD83A[\uDCC5\uDCC6\uDCD0-\uDCFF\uDD44-\uDD4A\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDC70\uDCAC\uDCB0\uDCB5-\uDD00\uDD2E\uDD3E-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDCFF\uDD0D-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEE0-\uDEFF]|\uD86D[\uDF3A-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFEF]|\uD87B[\uDE5E-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDF4F]|\uD888[\uDFB0-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g, "");
    if ("" === replaced1) {
      const str8 = appChannelApplication.name.trim();
      replaced1 = str8.toLowerCase();
    }
    tmp17 = replaced !== replaced1;
  }
  const tmp2Result2 = tmp2(safeAreaTop[16]);
  const channelChatUnread = tmp2Result2.useChannelChatUnread(channel.id);
  ({ mentionCount, hasUnread } = channelChatUnread);
  const tmp22 = frameId(safeAreaTop[17])(channel, true);
  onPress = tmp22;
  let IconComponent;
  if (tmp22 != null) {
    IconComponent = tmp22.IconComponent;
  }
  if (null != IconComponent) {
    onPress = undefined;
    if (tmp22 != null) {
      onPress = tmp22.onPress;
    }
    if (null != onPress) {
      let sum1;
      if (tmp10) {
        let sum = 88 + tmp6(tmp3[5]).space.PX_8;
        sum1 = sum + tmp6(tmp3[5]).space.PX_12;
      }
      const tmp28 = closure_12(safeAreaBottom, sum1);
      const items5 = [frameId, iframeId, safeAreaTop];
      const effect1 = obj4.useEffect(() => {
        if (null != frameId) {
          const rect = { height: 0, top: Math.round(safeAreaTop), left: 0, right: 0 };
          const _Math = Math;
          const postConjureHeaderInsets = conjureHeaderOverlayBridge.postConjureHeaderInsets;
          conjureHeaderOverlayBridge;
          const result = postConjureHeaderInsets(tmp, rect);
        }
      }, items5);
      const items6 = [frameId];
      const effect2 = obj4.useEffect(() => null != frameId ? (() => {
        const obj = channel(safeAreaTop[18]);
        const result = obj.postConjureHeaderInsets(frameId, { height: 0, top: 0, left: 0, right: 0 });
      }) : undefined, items6);
      const items7 = [channel.id];
      const items8 = [, ];
      ({ guild_id: arr9[0], id: arr9[1] } = channel);
      const callback3 = obj4.useCallback(() => {
        openConjureAppChannelSheetDefault(channel.id);
      }, items7);
      const items9 = [onMinimize, channel, navigation, flag];
      const callback4 = obj4.useCallback(() => {
        let guild_id = channel.guild_id;
        const tmp = openChannelSecondaryViewChatDefault;
        const tmp2 = channel;
        if (guild_id == null) {
          guild_id = metroImportAll;
        }
        tmp(guild_id, tmp2.id);
      }, items8);
      if (null != onMinimize) {
        let XSmallIcon;
        let stringResult;
        if (!tmp9) {
          XSmallIcon = tmp2(tmp3[22]).ArrowLargeLeftIcon;
        }
        let intl = tmp2(tmp3[14]).intl;
        const string = intl.string;
        if (tmp9) {
          stringResult = string(tmp6(tmp3[15]).HOiFJu);
        } else {
          let VkMnR2;
          if (null != onMinimize) {
            VkMnR2 = tmp2(tmp3[14]).t["13/7kX"];
          } else {
            VkMnR2 = tmp2(tmp3[14]).t.VkMnR2;
          }
          stringResult = string(VkMnR2);
        }
        let obj3 = { style: items10, onLayout: callback1, accessibilityLabel: intl2.string(tmp2(tmp3[14]).t.BIYAqa), children: items11 };
        items10 = [tmp28.bar, animatedStyle];
        const View = tmp6(tmp3[24]).View;
        intl2 = tmp2(tmp3[14]).intl;
        let tmp37Result = null;
        if (tmp12) {
          ({ viewTabs: obj7.style, viewTabsContent: obj7.contentContainerStyle } = tmp);
          const obj5 = {
            horizontal: true,
            showsHorizontalScrollIndicator: false,
            style: null,
            contentContainerStyle: null,
            accessibilityRole: "tablist",
            accessibilityLabel: formatToPlainString(vlRbjR, obj6),
            children: viewTargets.map((item) => {
                      let Text;
                      let str2;
                      let closure_0 = item;
                      let obj = channel(safeAreaTop[25]);
                      const previewTargetKeyResult = obj.previewTargetKey(item);
                      let tmp4 = previewTargetKeyResult === closure_5;
                      const selected = tmp4;
                      let str = name;
                      const getPreviewTabLabel = channel(safeAreaTop[25]).getPreviewTabLabel;
                      const tmp5 = channel(safeAreaTop[25]);
                      if (name == null) {
                        str = "";
                      }
                      const previewTabLabel = getPreviewTabLabel(item, str);
                      let items = [closure_9.viewPill, ];
                      let viewPillSelected = null;
                      let PressableOpacity = tmp(tmp2[26]).PressableOpacity;
                      if (tmp4) {
                        viewPillSelected = closure_9.viewPillSelected;
                      }
                      let obj2 = {
                        style: items,
                        accessibilityRole: "tab",
                        accessibilityState: { selected: tmp4 },
                        onPress() {
                          return onSelectView(item);
                        },
                        children: tmp7(Text, { variant: "body-sm/medium", color: str2, lineClamp: 1, children: previewTabLabel })
                      };
                      items[1] = viewPillSelected;
                      str2 = "text-subtle";
                      Text = tmp(tmp2[27]).Text;
                      if (tmp4) {
                        str2 = "text-strong";
                      }
                      let tmp7Result = tmp7(PressableOpacity, obj2, previewTargetKeyResult);
                      if (0 !== length.length) {
                        const obj3 = {
                          triggerOnLongPress: true,
                          items: tmp10,
                          children(ref) {
                              let Text;
                              let items;
                              let obj2;
                              let viewPillSelected = null;
                              ref = ref.ref;
                              const merged = Object.assign(ref, Object.assign({ ref: 0 }));
                              const obj = {
                                ref,
                                style: items,
                                accessibilityRole: "tab",
                                accessibilityState: { selected },
                                onPress() {
                                  return onSelectView(item);
                                },
                                children: React4(Text, obj2)
                              };
                              const PressableOpacity = Pressables.PressableOpacity;
                              const merged1 = Object.assign(merged);
                              items = [c9.viewPill, ];
                              if (selected) {
                                viewPillSelected = c9.viewPillSelected;
                              }
                              items[1] = viewPillSelected;
                              let str = "text-subtle";
                              Text = Text_Text.Text;
                              if (selected) {
                                str = "text-strong";
                              }
                              obj2 = { variant: "body-sm/medium", color: str, lineClamp: 1, children: previewTabLabel };
                              return React4(PressableOpacity, obj);
                            }
                        };
                        tmp7Result = tmp7(tmp(tmp2[28]).ContextMenu, obj3, previewTargetKeyResult);
                      }
                      return tmp7Result;
                    })
          };
          const intl3 = tmp2(tmp3[14]).intl;
          formatToPlainString = intl3.formatToPlainString;
          let str9 = name;
          vlRbjR = tmp6(tmp3[15]).vlRbjR;
          const tmp37 = closure_9;
          const tmp38 = flag;
          if (name == null) {
            str9 = "";
          }
          obj6 = { name: str9 };
          tmp37Result = tmp37(tmp38, obj5);
        }
        items11 = [tmp37Result, ];
        const obj8 = { style: tmp.row, onLayout: callback2, children: items12 };
        const obj9 = { style: tmp.sideSlot, children: closure_9(PressableOpacity, obj10) };
        obj10 = { style: tmp.squircleButton, accessibilityRole: "button", accessibilityLabel: stringResult, onPress: tmp33, children: closure_9(XSmallIcon, obj11) };
        obj11 = { size: "sm", color: frameId(safeAreaTop[5]).colors.INTERACTIVE_ICON_DEFAULT };
        PressableOpacity = tmp2(tmp3[26]).PressableOpacity;
        items12 = [closure_9(closure_5, obj9), , ];
        const obj12 = { style: tmp28.identityButton, accessibilityRole: "button", accessibilityLabel: "" + name + ", " + intl4.string(tmp2(safeAreaTop[14]).t.OBr7Cw), onPress: callback3, children: items14 };
        const PressableOpacity2 = tmp2(tmp3[26]).PressableOpacity;
        intl4 = tmp2(tmp3[14]).intl;
        const _HermesInternal = HermesInternal;
        const obj13 = { style: tmp.titleRow, children: items13 };
        const obj14 = { variant: "body-md/semibold", color: "text-default", lineClamp: 1, style: tmp.appName, children: name };
        items13 = [closure_9(tmp2(tmp3[27]).Text, obj14), ];
        const obj15 = { size: "xxs", color: frameId(safeAreaTop[5]).colors.INTERACTIVE_ICON_DEFAULT };
        const ChevronSmallDownIcon = tmp2(tmp3[29]).ChevronSmallDownIcon;
        items13[1] = closure_9(ChevronSmallDownIcon, obj15);
        items14 = [navigation(closure_5, obj13), ];
        let tmp40Result = null;
        if (tmp17) {
          const _HermesInternal2 = HermesInternal;
          const obj16 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 1, children: "#" + str };
          let Text = tmp2(tmp3[27]).Text;
          tmp40Result = tmp40(Text, obj16);
        }
        items14[1] = tmp40Result;
        items12[1] = navigation(PressableOpacity2, obj12);
        const obj17 = { style: items15, children: items16 };
        items15 = [, ];
        ({ sideSlot: arr16[0], rightSlot: arr16[1] } = tmp);
        let tmp40Result3 = null;
        if (null != IconComponent) {
          let onPress1;
          if (tmp22 != null) {
            onPress1 = tmp22.onPress;
          }
          tmp40Result3 = null;
          if (null != onPress1) {
            const obj18 = {
              style: tmp.squircleButton,
              accessibilityRole: "button",
              accessibilityLabel,
              onPress() {
                          onPress = onPress.onPress;
                          let onPressResult;
                          if (onPress != null) {
                            onPressResult = onPress({});
                          }
                          return onPressResult;
                        },
              children: closure_9(IconComponent, obj19)
            };
            accessibilityLabel = tmp22.accessibilityLabel;
            const PressableOpacity3 = tmp2(tmp3[26]).PressableOpacity;
            if (accessibilityLabel == null) {
              const intl5 = tmp2(tmp3[14]).intl;
              accessibilityLabel = intl5.string(tmp2(tmp3[14]).t.w4m945);
            }
            obj19 = { size: "sm", color: frameId(safeAreaTop[5]).colors.INTERACTIVE_ICON_DEFAULT };
            tmp40Result3 = tmp40(PressableOpacity3, obj18);
          }
        }
        items16 = [tmp40Result3, ];
        let tmp35Result = null;
        if (tmp10) {
          let tmp40Result4;
          const obj20 = { style: tmp.squircleButton, accessibilityRole: "button", accessibilityLabel: intl6.string(tmp2(safeAreaTop[14]).t.kkKapG), onPress: callback4, children: items17 };
          const PressableOpacity4 = tmp2(tmp3[26]).PressableOpacity;
          intl6 = tmp2(tmp3[14]).intl;
          const obj21 = { size: "sm", color: frameId(safeAreaTop[5]).colors.INTERACTIVE_ICON_DEFAULT };
          const ChatIcon = tmp2(tmp3[30]).ChatIcon;
          items17 = [closure_9(ChatIcon, obj21), ];
          if (mentionCount > 0) {
            const obj22 = { value: mentionCount, style: tmp.mentionBadge };
            tmp40Result4 = tmp40(tmp2(tmp3[31]).Badge, obj22);
          } else {
            tmp40Result4 = null;
            if (hasUnread) {
              const obj23 = { size: tmp2(safeAreaTop[32]).CHANNEL_BADGE_SIZE, maskSize: 2, maskColor: tmp.unreadBadgeMask.color, style: tmp.unreadBadge };
              const tmp6Result = frameId(safeAreaTop[32]);
              tmp40Result4 = tmp40(tmp6Result, obj23);
            }
          }
          items17[1] = tmp40Result4;
          tmp35Result = tmp35(PressableOpacity4, obj20);
        }
        items16[1] = tmp35Result;
        items12[2] = navigation(closure_5, obj17);
        items11[1] = navigation(closure_5, obj8);
        return navigation(View, obj3);
      }
      XSmallIcon = tmp2(tmp3[23]).XSmallIcon;
    }
  }
  sum1 = 44 + tmp6(tmp3[5]).space.PX_12;
};
