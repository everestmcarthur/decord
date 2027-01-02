// Module ID: 20003
// Function ID: 20004
// Name: AppChannel
// Dependencies: [32, 19, 17, 14945, 20004, 9311, 1071, 21, 575, 5398, 19678, 9302, 20005, 9303, 1114, 2030, 7519, 12305, 12295, 20006, 19681, 12332, 14944, 19680, 13075, 7906, 5966, 13079, 12330, 20009, 11050, 20010, 7836, 6122, 1419, 11328, 5940, 14498, 12340, 20013, 1662, 10138, 20015, 5581, 14470, 9310, 7908, 15337, 8012, 15338, 20016, 12262, 2]
// Exports: default

// Module 20003 (AppChannel)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl4 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import useSystemKeyboardHeightDefault from "useSystemKeyboardHeight" /* 2030 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import FastImageDefault from "FastImage" /* 6122 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7519 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7836 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9302 */;
import useActiveTheme from "useActiveTheme" /* 9303 */;
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat" /* 9310 */;
import StatusBarDefault from "StatusBar" /* 10138 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 11050 */;
import ConjureAppIconTileDefault from "ConjureAppIconTile" /* 11328 */;
import VoicePanelDockLayout from "VoicePanelDockLayout" /* 12295 */;
import ConjureConnectedAppsDock from "ConjureConnectedAppsDock" /* 12305 */;
import useConjureChannelProjectDefault from "useConjureChannelProject" /* 14498 */;
import conjureHeaderOverlayBridge from "conjureHeaderOverlayBridge" /* 14944 */;
import useConjureProjectInteractiveTargetsDefault from "useConjureProjectInteractiveTargets" /* 15337 */;
import ConjureSurfaceOrderSheet from "ConjureSurfaceOrderSheet" /* 15338 */;
import InsetFrame from "InsetFrame" /* 19678 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 19680 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19681 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 20004 */;
import FrameSurfaceState from "FrameSurfaceState" /* 20005 */;
import ConjureChannelChatToastsDefault from "ConjureChannelChatToasts" /* 20010 */;
import AppChannelChatPanelDefault from "AppChannelChatPanel" /* 20013 */;
import ConjureAppChannelBottomBarDefault from "ConjureAppChannelBottomBar" /* 20015 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 20016 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureAppChannelHeaderOverlayStore from "ConjureAppChannelHeaderOverlayStore" /* 14945 */;
import AppChannelChatPanelStore from "AppChannelChatPanelStore" /* 9311 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c10;
let c9;
let closure_14;
let closure_15;
let closure_17;
let closure_18;
let closure_19;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let size;
let tmp7;
let unpackModuleId;
const AppChannelTransition = tmp7(12340);
function AppChannelMessage(arg0) {
  let description;
  let heading;
  let str;
  ({ description, heading } = arg0);
  const obj = { heading, description, descriptionColor: str };
  str = "text-muted";
  const tmp = useIsUsingClientThemeDefault();
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp2 = authStore4;
  if (tmp) {
    str = "text-default";
  }
  return tmp2(FrameSurfaceExplanation, obj);
}
function AppChannelError() {
  let obj3;
  const obj = useActiveTheme;
  const isCustomThemeActive = obj.useIsCustomThemeActive();
  const intl = intl4.intl;
  const stringResult = intl.string(intl4.t.VquUff);
  const intl2 = intl4.intl;
  const stringResult1 = intl2.string(intl4.t["Sd9D/R"]);
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp4 = authStore4;
  if (isCustomThemeActive) {
    obj3 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
    const obj2 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
  } else {
    obj3 = { heading: stringResult, error: stringResult1 };
  }
  return tmp4(FrameSurfaceExplanation, obj3);
}
function OpenAppChannel(applicationId) {
  let activeViewKey;
  let channel;
  let frame;
  let headerVisible;
  let intl;
  let intl2;
  let intl3;
  let isNavigationScreen;
  let items4;
  let items5;
  let items6;
  let items7;
  let minimizeAppChannel;
  let num4;
  let onReorderViews;
  let onSelectView;
  let screenIndex;
  let state;
  let surface;
  let tmp50;
  let tmp70Result;
  let viewTargets;
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let flag = applicationId.isActive;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = applicationId.useBottomNavBar;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ isNavigationScreen, minimizeAppChannel } = applicationId);
  if (isNavigationScreen === undefined) {
    isNavigationScreen = true;
  }
  const viewId = applicationId.viewId;
  let num2;
  let closure_5;
  let id2;
  let iframeId;
  let id;
  let tmp = headerVisible;
  let tmp2 = viewId;
  ({ screenIndex, viewTargets, activeViewKey, onSelectView, onReorderViews } = applicationId);
  const tmp3 = headerVisible(viewId[15])();
  const insets = headerVisible(viewId[16])().insets;
  const top = insets.top;
  const bottom = insets.bottom;
  const useConnectedConjureAppsDockHeight = applicationId(viewId[17]).useConnectedConjureAppsDockHeight;
  const tmp5 = applicationId(viewId[17]);
  let obj = applicationId(viewId[18]);
  const connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj.useChannelDockHeight(), bottom, channel.id);
  const items = [viewId];
  const memo = num2.useMemo(() => {
    let tmp2;
    if (null != viewId) {
      tmp2 = { customId: tmp };
      const obj = { customId: tmp };
    }
    return tmp2;
  }, items);
  ({ frame, state } = headerVisible(viewId[19])({ applicationId, surface, launch: memo }));
  let id1;
  headerVisible(viewId[19])({ applicationId, surface, launch: memo });
  const tmp9 = closure_11;
  if (frame != null) {
    id1 = frame.id;
  }
  const tmp9Result = tmp9(id1);
  if (flag2) {
    flag2 = !headerVisible;
  }
  let mode;
  const tmp12 = iframeId;
  if (tmp9Result != null) {
    mode = tmp9Result.mode;
  }
  let tmp15 = channel.type === ChannelTypes.GUILD_APP;
  const tmp12Result = tmp12(mode);
  if (tmp15) {
    tmp15 = !flag2;
  }
  let num = 0;
  if (!flag2) {
    let bound = bottom;
    if (tmp15) {
      const _Math = Math;
      bound = Math.max(0, bottom - PX_20);
    }
    num = bound;
  }
  num2 = 0;
  if (connectedConjureAppsDockHeight <= 0) {
    num2 = num;
  }
  closure_5 = tmp19;
  let tmp20 = null;
  if (flag2 && !tmp12Result) {
    let backgroundColor;
    if (tmp9Result != null) {
      backgroundColor = tmp9Result.backgroundColor;
    }
    tmp20 = null;
    if (null != backgroundColor) {
      tmp20 = id(tmp9Result.backgroundColor, tmp9Result.tone);
    }
  }
  const tmp23 = closure_10(tmp20);
  let tmp24 = null;
  if (flag) {
    tmp24 = null;
    if (flag2) {
      let tone1;
      if (flag2 && !tmp12Result) {
        let tmp28 = null;
        if (null != tmp23) {
          let tmp30 = closure_9(tmp23, "auto");
          if (tmp30 == null) {
            tmp30 = null;
          }
          tmp28 = tmp30;
        }
        tone1 = tmp28;
      } else {
        let tone;
        if (tmp9Result != null) {
          tone = tmp9Result.tone;
        }
        if ("light" === tone) {
          tone1 = tmp9Result.tone;
        } else {
          let tone2;
          if (tmp9Result != null) {
            tone2 = tmp9Result.tone;
          }
          tone1 = null;
        }
      }
      tmp24 = tone1;
    }
  }
  let num3 = 0;
  const bound1 = Math.max(tmp3, connectedConjureAppsDockHeight);
  const tmp31 = closure_22;
  if (flag2 && !tmp12Result) {
    num3 = top;
  }
  const tmp31Result = tmp31(bound1, num3, tmp23);
  const items1 = [top, num2, headerVisible, flag2 && !tmp12Result];
  const memo1 = obj2.useMemo(() => {
    const rect = { top, bottom: num2, left: 0, right: 0 };
    let tmp2 = headerVisible;
    const tmp = getInlineFramePresentationDefault;
    if (!headerVisible) {
      tmp2 = closure_5;
    }
    return tmp(rect, tmp2);
  }, items1);
  tmp(tmp2[21])(applicationId, surface);
  id2 = null;
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    id2 = frame.id;
  }
  iframeId = null;
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    iframeId = frame.data.iframeId;
  }
  const items2 = [id2, iframeId];
  const effect = obj2.useEffect(() => {
    let tmp2 = null != id2;
    const tmp = id2;
    if (tmp2) {
      tmp2 = null != iframeId;
    }
    if (tmp2) {
      const obj = conjureHeaderOverlayBridge;
      const result = obj.queryConjureHeaderOverlay(tmp);
    }
  }, items2);
  let tmp40 = !flag2;
  const tmpResult = tmp(tmp2[23]);
  if (!flag2) {
    tmp40 = state === tmp4(tmp2[19]).FrameLifecycleState.Launched;
  }
  tmpResult(tmp40);
  let tmp43 = null;
  const tmpResult4 = tmp(tmp2[24]);
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    tmp43 = applicationId;
  }
  tmpResult4(tmp43);
  const tmp4Result = applicationId(tmp2[25]);
  const isConjureChannelCandidate = tmp4Result.useIsConjureChannelCandidate(channel, "AppChannel");
  let id3;
  const tmp46 = closure_12;
  if (frame != null) {
    id3 = frame.id;
  }
  id = channel.id;
  const items3 = [id];
  const tmp46Result = tmp46(id3);
  const callback = obj2.useCallback((id) => {
    const obj = transitionToChannel;
    obj.transitionToMessage(id, id.id);
  }, items3);
  if (applicationId(tmp2[19]).FrameLifecycleState.Launched === state) {
    let tmp64Result;
    const obj3 = { frameId: frame.id, level: applicationId(tmp2[28]).FrameStackLevel.WithinAppContent, presentation: memo1 };
    const tmpResult5 = tmp(tmp2[27]);
    const tmp62 = closure_17(tmpResult5, obj3);
    let tmp60Result = null;
    if (tmp46Result) {
      let framedUpdateBar;
      const ConjureFrameUpdateBarContent = tmp4(tmp2[29]).ConjureFrameUpdateBarContent;
      if (flag2) {
        framedUpdateBar = { top };
        const obj4 = { top };
      } else if (tmp15) {
        framedUpdateBar = tmp31Result.framedUpdateBar;
      }
      const obj5 = {
        style: framedUpdateBar,
        onReload() {
              const obj = ConjurePreviewActionCreators;
              return obj.reloadConjureAppFrames(applicationId, { refresh: true });
            }
      };
      tmp60Result = tmp60(ConjureFrameUpdateBarContent, obj5);
    }
    if (flag2) {
      const obj6 = { children: items4 };
      items4 = [tmp62, tmp60Result];
      tmp64Result = tmp64(closure_18, obj6);
    } else if (tmp15) {
      const obj7 = { style: tmp31Result.frameStage, children: items5 };
      items5 = [tmp60Result, ];
      const obj8 = { children: tmp62 };
      items5[1] = closure_17(applicationId(tmp2[10]).InsetFrameCard, obj8);
      tmp64Result = tmp64(id2, obj7);
    } else {
      const obj9 = { children: items6 };
      items6 = [tmp62, tmp60Result];
      tmp64Result = tmp64(closure_18, obj9);
    }
    tmp50 = tmp64Result;
  } else if (applicationId(tmp2[19]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj10 = { description: intl3.string(applicationId(tmp2[14]).t["2KIDX+"]) };
    intl3 = tmp4(tmp2[14]).intl;
    tmp50 = closure_17(AppChannelMessage, obj10);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.NoApplication === state) {
    const obj11 = { description: intl2.string(applicationId(tmp2[14]).t.izggZO) };
    intl2 = tmp4(tmp2[14]).intl;
    tmp50 = closure_17(AppChannelMessage, obj11);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj12 = { description: intl.string(applicationId(tmp2[14]).t["iUWcU/"]) };
    intl = tmp4(tmp2[14]).intl;
    tmp50 = closure_17(AppChannelMessage, obj12);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.Error === state) {
    tmp50 = closure_17(AppChannelError, {});
  } else if (applicationId(tmp2[19]).FrameLifecycleState.AwaitingLaunch === state) {
    tmp50 = closure_17(tmp4(tmp2[12]).FrameSurfaceLoading, {});
  }
  if (flag2) {
    const obj13 = { channel, frame, frameId: id2, iframeId, isActive: flag, padTop: flag2 && !tmp12Result, topSpacerBg: tmp23, statusBarTheme: tmp24, minimizeAppChannel, isNavigationScreen, screenIndex, viewTargets, activeViewKey, onSelectView, onReorderViews, edgeSwipeOnlyActive: state === applicationId(tmp2[19]).FrameLifecycleState.Launched, showChatToasts: state === applicationId(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate, onOpenChatFromToast: callback, children: tmp50 };
    state === applicationId(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate;
    tmp70Result = closure_17(AppChannelBottomBarShell, obj13);
  } else {
    tmp70Result = tmp50;
    if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
      const obj14 = { style: tmp31Result.container, children: items7 };
      items7 = [tmp50, ];
      let tmp73Result = null;
      const tmp70 = closure_19;
      const tmp71 = id2;
      if (isConjureChannelCandidate) {
        const obj15 = { channelId: id, topInset: num4, onOpenChat: callback };
        num4 = 0;
        const tmp73 = closure_17;
        const tmpResult6 = tmp(tmp2[31]);
        if (!headerVisible) {
          num4 = top;
        }
        tmp73Result = tmp73(tmpResult6, obj15);
      }
      items7[1] = tmp73Result;
      tmp70Result = tmp70(tmp71, obj14);
    }
  }
  return tmp70Result;
}
function ClosedAppChannel(arg0) {
  let Button;
  let applicationId;
  let intl;
  let name;
  let obj15;
  let obj4;
  let obj5;
  let obj8;
  let onLaunch;
  let tmp4Result;
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_21();
  const obj = ApplicationActionCreators;
  const data = obj.useApplication(applicationId).data;
  let icon;
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj2 = { source: obj5.getApplicationIconSource(obj4), style: tmp.icon };
    obj4 = { id: null, icon: null, size: 64 };
    ({ id: obj6.id, icon: obj6.icon } = data);
    const tmp11 = FastImageDefault;
    obj5 = AvatarUtilsDefault;
    tmp4Result = tmp4(tmp11, obj2);
  } else {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp4Result = null;
    if (null != conjureProjectId) {
      const obj7 = { style: tmp.icon, children: authStore4(ConjureAppIconTileDefault, obj8) };
      obj8 = { applicationId: null, name: null, size: 64 };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      tmp4Result = tmp4(metroRequire, obj7);
    }
  }
  const obj14 = { icon: tmp4Result, heading: name, action: authStore4(Button, obj15) };
  name = undefined;
  if (data != null) {
    name = data.name;
  }
  obj15 = { text: intl.string(intl4.t.PPYvuv), onPress: onLaunch };
  Button = tmp2(5940).Button;
  intl = tmp2(1114).intl;
  return authStore4(FrameSurfaceExplanation, obj14);
}
function AppChannelBottomBarShell(padTop) {
  let View;
  let View2;
  let activeViewKey;
  let backdropStyle;
  let bottom;
  let bottomBarStyle;
  let cardStyle;
  let channel;
  let edgeSwipeOnlyActive;
  let frame;
  let frameId;
  let iframeId;
  let isActive;
  let isNavigationScreen;
  let items1;
  let items2;
  let items3;
  let items5;
  let minimizeAppChannel;
  let num2;
  let num3;
  let obj13;
  let obj4;
  let obj8;
  let obj9;
  let onCardLayout;
  let onReorderViews;
  let onSelectView;
  let screenIndex;
  let tmp16;
  let tmp17;
  let tmp31;
  let toastsStyle;
  let top;
  let viewTargets;
  let viewportStyle;
  let zoomEnabled;
  ({ channel, frame } = padTop);
  if (frame === undefined) {
    frame = null;
  }
  ({ isActive, frameId, iframeId } = padTop);
  if (isActive === undefined) {
    isActive = true;
  }
  let flag = padTop.padTop;
  if (flag === undefined) {
    flag = true;
  }
  let topSpacerBg = padTop.topSpacerBg;
  if (topSpacerBg === undefined) {
    topSpacerBg = null;
  }
  let statusBarTheme = padTop.statusBarTheme;
  if (statusBarTheme === undefined) {
    statusBarTheme = null;
  }
  ({ edgeSwipeOnlyActive, minimizeAppChannel, isNavigationScreen, screenIndex, viewTargets, activeViewKey, onSelectView, onReorderViews } = padTop);
  if (edgeSwipeOnlyActive === undefined) {
    edgeSwipeOnlyActive = false;
  }
  let flag2 = padTop.showChatToasts;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const onOpenChatFromToast = padTop.onOpenChatFromToast;
  const children = padTop.children;
  const tmp3 = closure_15(channel.id);
  const obj = { isKeyboardAwareOnIOS: !tmp3, isKeyboardAwareOnAndroid: !tmp3 };
  const tmp6 = useSystemKeyboardHeightDefault();
  ({ top, bottom } = useSafeAreaInsetsKeyboardAwareDefault(obj).insets);
  const useConnectedConjureAppsDockHeight = ConjureConnectedAppsDock.useConnectedConjureAppsDockHeight;
  ConjureConnectedAppsDock;
  const obj2 = VoicePanelDockLayout;
  const connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj2.useChannelDockHeight(), bottom, channel.id);
  let bound = connectedConjureAppsDockHeight;
  if (!tmp3) {
    const _Math = Math;
    bound = Math.max(tmp6, connectedConjureAppsDockHeight);
  }
  let num = 0;
  const tmp12 = closure_22;
  if (flag) {
    num = top;
  }
  const tmp12Result = tmp12(0, num, topSpacerBg);
  const tmp14 = map1(channel, useConjureChannelProjectDefault(channel));
  [tmp16, tmp17] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  const tmp7Result = AppChannelTransition;
  const appChannelZoomTransitionStyles = tmp7Result.useAppChannelZoomTransitionStyles(channel.id, true, frame);
  ({ zoomEnabled, onCardLayout, backdropStyle, cardStyle, viewportStyle, bottomBarStyle, toastsStyle } = appChannelZoomTransitionStyles);
  useEdgeOnlySwipeExitDefault(edgeSwipeOnlyActive, tmp16);
  const items = [tmp12Result.container, , ];
  let bottomBarContainer = !zoomEnabled;
  const obj3 = { channel, isActive, canOpenChat: tmp14, bottomBarZone: tmp16, screenIndex, children: closure_19(metroRequire, obj4) };
  const tmp4Result = AppChannelChatPanelDefault;
  if (!zoomEnabled) {
    bottomBarContainer = tmp12Result.bottomBarContainer;
  }
  obj4 = { style: items, children: items2 };
  items[1] = bottomBarContainer;
  items[2] = { paddingBottom: bound };
  let tmp20Result = null;
  if (zoomEnabled) {
    const obj5 = { pointerEvents: "none", style: items1 };
    items1 = [tmp12Result.backdrop, backdropStyle];
    tmp20Result = tmp20(tmp4(1662).View, obj5);
  }
  items2 = [tmp20Result, , , , ];
  let tmp20Result4 = null;
  if (null != statusBarTheme) {
    let str = "light-content";
    const tmp4Result3 = StatusBarDefault;
    if ("light" === statusBarTheme) {
      str = "dark-content";
    }
    const obj6 = { barStyle: str };
    tmp20Result4 = tmp20(tmp4Result3, obj6);
  }
  items2[1] = tmp20Result4;
  let tmp27;
  const obj7 = { style: tmp12Result.appStage, children: authStore4(View, obj8) };
  View = tmp4(1662).View;
  if (zoomEnabled) {
    tmp27 = onCardLayout;
  }
  obj8 = { onLayout: tmp27, style: items3, children: closure_19(View2, obj9) };
  items3 = [tmp12Result.fullBleedCardShadow, zoomEnabled && cardStyle];
  const items4 = [tmp12Result.fullBleedViewport, ];
  let tmp28 = zoomEnabled;
  View2 = tmp4(1662).View;
  if (zoomEnabled) {
    tmp28 = viewportStyle;
  }
  obj9 = { style: items4, children: items5 };
  items4[1] = tmp28;
  let tmp20Result5 = null;
  if (flag) {
    const obj10 = { style: tmp12Result.topSpacer };
    tmp20Result5 = tmp20(tmp23, obj10);
  }
  items5 = [tmp20Result5, children];
  items2[2] = authStore4(metroRequire, obj7);
  const obj11 = { channel, frameId, iframeId, safeAreaTop: num2, safeAreaBottom: num3, onMinimize: minimizeAppChannel, isNavigationScreen, viewTargets, activeViewKey, onSelectView, onReorderViews, onSwipeZoneChange: tmp17, animatedStyle: tmp31 };
  num2 = 0;
  const tmp4Result4 = ConjureAppChannelBottomBarDefault;
  if (!flag) {
    num2 = top;
  }
  num3 = 0;
  if (bound <= 0) {
    num3 = bottom;
  }
  tmp31 = undefined;
  if (zoomEnabled) {
    tmp31 = bottomBarStyle;
  }
  items2[3] = authStore4(tmp4Result4, obj11);
  let tmp20Result6 = null;
  if (flag2) {
    tmp20Result6 = null;
    if (!tmp3) {
      tmp20Result6 = null;
      if (null != onOpenChatFromToast) {
        const items6 = [tmp12Result.toastsLayer, ];
        const View3 = tmp4(1662).View;
        if (zoomEnabled) {
          zoomEnabled = toastsStyle;
        }
        items6[1] = zoomEnabled;
        const obj12 = { pointerEvents: "box-none", style: items6, children: authStore4(ConjureChannelChatToastsDefault, obj13) };
        obj13 = { channelId: channel.id, topInset: top, onOpenChat: onOpenChatFromToast };
        tmp20Result6 = tmp20(View3, obj12);
      }
    }
  }
  items2[4] = tmp20Result6;
  return authStore4(tmp4Result, obj3, channel.id);
}
function AppChannel(headerVisible) {
  let applicationId;
  let channel;
  ({ applicationId, channel } = headerVisible);
  headerVisible = headerVisible.headerVisible;
  let tmp = undefined === headerVisible || headerVisible;
  const isActive = headerVisible.isActive;
  let tmp2 = undefined === isActive || isActive;
  const useBottomNavBar = headerVisible.useBottomNavBar;
  const viewId = headerVisible.viewId;
  const items = [, , ];
  const tmp3 = undefined !== useBottomNavBar && useBottomNavBar;
  ({ id: arr[0], guild_id: arr[1] } = channel);
  items[2] = viewId;
  const memo = react.useMemo(() => {
    let tmp2 = null;
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: channel.id, guildId: channel.guild_id };
    if (null != viewId) {
      tmp2 = { instanceKey: tmp };
      const obj2 = { instanceKey: tmp };
    }
    const merged = Object.assign(tmp2);
    return obj;
  }, items);
  let obj = {
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = gesture(channel.id);
      const tmp = channel;
      if (!tmp2) {
        const obj = openChannelSecondaryViewChat;
        tmp2 = -1 !== obj.getChannelSecondaryViewChatIndex(tmp.id);
      }
      return tmp2;
    },
    isActive: tmp2
  };
  const tmp5 = viewId(14470)(obj);
  if (tmp5.isClosed) {
    let obj2 = { applicationId, onLaunch: tmp6 };
    const tmp7Result = closure_17(ClosedAppChannel, obj2);
    let tmp7Result2 = tmp7Result;
    if (tmp3) {
      tmp7Result2 = tmp7Result;
      if (!tmp) {
        const obj3 = { channel, isActive: tmp2, minimizeAppChannel: null, isNavigationScreen: null, screenIndex: null, viewTargets: null, activeViewKey: null, onSelectView: null, onReorderViews: null, children: tmp7Result };
        ({ minimizeAppChannel: obj4.minimizeAppChannel, isNavigationScreen: obj4.isNavigationScreen, screenIndex: obj4.screenIndex, viewTargets: obj4.viewTargets, activeViewKey: obj4.activeViewKey, onSelectView: obj4.onSelectView, onReorderViews: obj4.onReorderViews } = headerVisible);
        tmp7Result2 = tmp7(AppChannelBottomBarShell, obj3);
      }
    }
    return tmp7Result2;
  } else {
    const obj7 = { surface: memo };
    let merged = Object.assign(headerVisible);
    return closure_17(OpenAppChannel, obj7);
  }
}
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ isFloatingHeaderOverlayMode: metroImportDefault, resolveHeaderOverlaySurface: metroImportAll, resolveHeaderOverlayTheme: c9, resolveNativeHeaderColor: c10, useConjureHeaderOverlay: unpackModuleId } = ConjureAppChannelHeaderOverlayStore);
let closure_12 = ConjureFrameUpdateStore.useConjureFrameUpdateAvailable;
({ canShowAppChannelBottomBarChatButton: map1, isAppChannelChatPanelOpen: closure_14, useIsAppChannelChatPanelOpen: closure_15 } = AppChannelChatPanelStore);
const ChannelTypes = Constants.ChannelTypes;
({ jsx: closure_17, Fragment: closure_18, jsxs: closure_19 } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
let createStyles = createStyles_mod;
let obj = { icon: size };
size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
let closure_21 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_22 = createStyles.createStyles((paddingBottom, height, arg2) => {
  let obj2;
  let obj4;
  let obj5;
  let obj6;
  let obj7;
  let obj9;
  let BACKGROUND_BASE_LOWEST = arg2;
  const obj = { container: obj2, bottomBarContainer: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, backdrop: obj4, appStage: { flex: 1, zIndex: 1 }, toastsLayer: obj5, topSpacer: obj6, fullBleedCardShadow: obj7, fullBleedViewport: { flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl - 1, borderBottomRightRadius: nativeDefault.radii.xl - 1, overflow: "hidden" }, frameStage: obj9, framedUpdateBar: { position: "relative", borderRadius: nativeDefault.radii.lg } };
  obj2 = { flex: 1, paddingBottom };
  obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj5 = { zIndex: 10 };
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj6 = { height, backgroundColor: BACKGROUND_BASE_LOWEST };
  if (arg2 == null) {
    BACKGROUND_BASE_LOWEST = tmp(575).colors.BACKGROUND_BASE_LOWEST;
  }
  obj7 = { flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl, borderBottomRightRadius: nativeDefault.radii.xl, borderBottomWidth: 1, borderLeftWidth: 1, borderRightWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged2 = Object.assign(tmp(575).shadows.SHADOW_HIGH);
  obj9 = { paddingTop: nativeDefault.space.PX_0, paddingBottom: PX_20, gap: nativeDefault.space.PX_8 };
  ({ flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl - 1, borderBottomRightRadius: nativeDefault.radii.xl - 1, overflow: "hidden" });
  const merged3 = Object.assign(InsetFrame.insetFrameStage);
  ({ position: "relative", borderRadius: nativeDefault.radii.lg });
  return obj;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannel.tsx");

export default function ConnectedAppChannel(channel) {
  let canReorder;
  let closure_1;
  let closure_2;
  let fn;
  let frameTargets;
  let intl;
  let intl2;
  let isActive;
  let isNavigationScreen;
  let minimizeAppChannel;
  let screenIndex;
  let tmp20;
  let tmp21;
  let tmp28;
  let tmp29;
  let tmp37;
  let tmp38;
  let useBottomNavBar;
  channel = channel.channel;
  let flag = channel.headerVisible;
  if (flag === undefined) {
    flag = true;
  }
  ({ isActive, useBottomNavBar } = channel);
  if (useBottomNavBar === undefined) {
    useBottomNavBar = false;
  }
  ({ minimizeAppChannel, isNavigationScreen, screenIndex } = channel);
  importDefault = undefined;
  dependencyMap = undefined;
  let tmp = channel;
  let obj = channel(7908);
  let application_id = channel.application_id;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  importDefault = tmp3;
  let tmp6 = null;
  const tmp5 = useConjureChannelProjectDefault;
  if (channel.type === ChannelTypes.DM) {
    tmp6 = channel;
  }
  const tmp5Result = tmp5(tmp6);
  dependencyMap = tmp5Result;
  ({ frameTargets, canReorder } = useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === ChannelTypes.DM }));
  useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === ChannelTypes.DM });
  tmp(7908);
  if (channel.type === ChannelTypes.DM) {
    let id = channel.id;
  }
  let activeFrameTarget = null;
  if (channel.type === ChannelTypes.DM) {
    const tmpResult5 = tmp(15337);
    activeFrameTarget = tmpResult5.resolveActiveFrameTarget(frameTargets, null, tmp10);
  }
  let previewTargetKeyResult = null;
  if (null != activeFrameTarget) {
    const tmpResult6 = tmp(8012);
    previewTargetKeyResult = tmpResult6.previewTargetKey(activeFrameTarget);
  }
  let id1;
  if (activeFrameTarget != null) {
    let view = activeFrameTarget.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    let appChannel;
    if (activeFrameTarget != null) {
      appChannel = activeFrameTarget.appChannel;
    }
    id1 = appChannel;
  }
  const items = [channel.id, tmp3];
  const callback = react.useCallback((view) => {
    const tmp = closure_1;
    if (tmp) {
      view = view.view;
      let id1;
      const setDMAppChannelViewId = conjureDMAppChannel.setDMAppChannelViewId;
      const id = channel.id;
      conjureDMAppChannel;
      if (view != null) {
        id1 = view.id;
      }
      if (id1 == null) {
        id1 = view.appChannel;
      }
      const result = setDMAppChannelViewId(id, id1);
    }
  }, items);
  if (channel.type === ChannelTypes.DM) {
    if (null != tmp5Result) {
      if (canReorder) {
        fn = () => {
          const obj = ConjureSurfaceOrderSheet;
          return obj.openConjureSurfaceOrderSheet(closure_2);
        };
      }
    }
  }
  useChannelAppFrameTeardownDefault(channel);
  const tmpResult7 = tmp(12262);
  const channelContentGate = tmpResult7.useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let tmp33;
    const tmpResult8 = tmp(12262);
    let result = tmpResult8.renderChannelContentGate(channelContentGate);
    if (null != result) {
      let tmp35Result = result;
      if (useBottomNavBar) {
        tmp35Result = result;
        if (!flag) {
          const obj2 = { channel, isActive, minimizeAppChannel, isNavigationScreen, screenIndex, viewTargets: tmp37, activeViewKey: previewTargetKeyResult, onSelectView: tmp38, onReorderViews: fn, children: result };
          tmp37 = undefined;
          const tmp35 = closure_17;
          const tmp36 = AppChannelBottomBarShell;
          if (channel.type === ChannelTypes.DM) {
            tmp37 = frameTargets;
          }
          tmp38 = undefined;
          if (channel.type === ChannelTypes.DM) {
            tmp38 = callback;
          }
          tmp35Result = tmp35(tmp36, obj2);
        }
      }
      tmp33 = tmp35Result;
    } else {
      tmp33 = closure_17(closure_6, {});
    }
    return tmp33;
  } else {
    let tmp18Result;
    if (null == application_id) {
      const obj3 = { heading: intl.string(tmp(1114).t.tU5fiM), description: intl2.string(tmp(1114).t.E94mJf) };
      intl = tmp(1114).intl;
      intl2 = tmp(1114).intl;
      const tmp25 = closure_17(AppChannelMessage, obj3);
      let tmp23Result = tmp25;
      const tmp23 = closure_17;
      if (useBottomNavBar) {
        tmp23Result = tmp25;
        if (!flag) {
          const obj4 = { channel, isActive, minimizeAppChannel, isNavigationScreen, screenIndex, viewTargets: tmp28, activeViewKey: previewTargetKeyResult, onSelectView: tmp29, onReorderViews: fn, children: tmp25 };
          tmp28 = undefined;
          const tmp27 = AppChannelBottomBarShell;
          if (channel.type === ChannelTypes.DM) {
            tmp28 = frameTargets;
          }
          tmp29 = undefined;
          if (channel.type === ChannelTypes.DM) {
            tmp29 = callback;
          }
          tmp23Result = tmp23(tmp27, obj4);
        }
      }
      tmp18Result = tmp23Result;
    } else {
      const obj5 = { applicationId: application_id, channel, headerVisible: flag, isActive, useBottomNavBar, minimizeAppChannel, isNavigationScreen, screenIndex, viewId: id1, viewTargets: tmp20, activeViewKey: previewTargetKeyResult, onSelectView: tmp21, onReorderViews: fn };
      tmp20 = undefined;
      const tmp18 = closure_17;
      const tmp19 = AppChannel;
      if (channel.type === ChannelTypes.DM) {
        tmp20 = frameTargets;
      }
      tmp21 = undefined;
      if (channel.type === ChannelTypes.DM) {
        tmp21 = callback;
      }
      tmp18Result = tmp18(tmp19, obj5);
    }
    return tmp18Result;
  }
};
