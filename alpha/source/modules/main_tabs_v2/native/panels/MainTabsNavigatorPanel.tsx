// Module ID: 18856
// Function ID: 18857
// Name: MainTabsNavigatorPanel
// Dependencies: [32, 19, 17, 1071, 5256, 21, 3, 5398, 575, 18857, 5544, 1510, 5547, 12346, 12585, 12347, 18858, 5992, 18859, 7908, 5966, 1109, 12340, 18860, 8192, 18863, 1662, 7053, 9303, 12304, 18864, 18865, 7190, 18872, 18873, 19578, 19579, 19580, 20160, 19364, 12305, 2]

// Module 18856 (MainTabsNavigatorPanel)
import LoggerDefault from "Logger" /* 3 */;
import nativeDefault from "native" /* 575 */;
import ComponentDispatchUtils from "ComponentDispatchUtils" /* 1109 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8192 */;
import useChannelScreensFromNavigation from "useChannelScreensFromNavigation" /* 18857 */;
import PanelsNavigationUtils from "PanelsNavigationUtils" /* 18858 */;
import ChannelScreenAnimatedFrameDefault from "ChannelScreenAnimatedFrame" /* 18863 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation, set;

let c9;
let closure_12;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let tmp;
let unpackModuleId;
const AppChannelTransition = tmp(12340);
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ View: hasOwnProperty, StyleSheet: metroRequire, Pressable: metroImportDefault } = react_native);
({ ComponentActions: metroImportAll, ME: c9 } = Constants);
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let tmp5 = new LoggerDefault("MainTabsNavigatorPanel");
let closure_13 = tmp5;
let obj = { container: { flex: 1 }, containerBackground: obj2, tabsContainer: { flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_14 = createStyles.createStyles(obj);
let closure_15 = { code: "(function MainTabsNavigatorPanelTsx1(){let[translateX,highestFullyRenderedScreenIndex,usePipZoomTransition,maxWidth,interpolate,workletClamp]=this.__closure;const currentTranslateX=translateX.get();const visible=currentTranslateX>0&&highestFullyRenderedScreenIndex.get()<1;if(!usePipZoomTransition){return{opacity:visible?1:0,transform:[{scale:1}]};}const progress=maxWidth>0?Math.max(0,Math.min(1,1-currentTranslateX/maxWidth)):1;return{opacity:visible?1:0,transform:[{scale:interpolate(progress,[0,1],[1,0.94],workletClamp)}]};})" };
const memoResult = react.memo(function MainTabsNavigatorPanel(showHeaderGradient) {
  let SidebarCoachmarkOverlay;
  let _undefined;
  let c3;
  let c7;
  let channelId2;
  let closure_2;
  let closure_4;
  let closure_6;
  let first1;
  let first3;
  let flag2;
  let isChatBesideChannelList;
  let isChatLockedOpen;
  let isDragging;
  let items16;
  let items18;
  let items19;
  let items20;
  let obj10;
  let obj9;
  let prop;
  let prop1;
  let ref;
  let tmp18;
  let tmp26;
  let tmp46;
  let tmp68;
  let tmp69;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp84;
  let tmp85;
  let tmp90;
  let tmp92;
  let tmp94;
  let type1;
  const f140365 = () => first3;
  let flag = showHeaderGradient.showHeaderGradient;
  if (flag === undefined) {
    flag = true;
  }
  navigation = undefined;
  isChatLockedOpen = undefined;
  let drawerWidth;
  _slicedToArray = undefined;
  react = undefined;
  first1 = undefined;
  closure_6 = undefined;
  c7 = undefined;
  let ref2;
  let first2;
  let ref3;
  let handleExit;
  let isNavigatorPanelsBesideChannelList;
  let logger;
  closure_14 = undefined;
  let panelGestureContext;
  let translateX;
  let movePanel;
  let maxWidth;
  let isDraggingRef;
  let obj5;
  let ref4;
  let callback4;
  let tmp = closure_14();
  let tmp2 = navigation;
  const tmp3 = drawerWidth;
  let obj = navigation(drawerWidth[11]);
  navigation = obj.useNavigation();
  let tmp5 = isChatLockedOpen;
  let tmp6 = isChatLockedOpen(drawerWidth[12])();
  ({ isChatBesideChannelList, isChatLockedOpen } = tmp6);
  let obj2 = navigation(drawerWidth[13]);
  drawerWidth = obj2.useDrawerWidth();
  const tmp8 = isChatLockedOpen(drawerWidth[14])();
  const tmp9 = isChatLockedOpen(drawerWidth[15])();
  let seam;
  if (tmp9 != null) {
    seam = tmp9.seam;
  }
  if (seam == null) {
    seam = null;
  }
  let obj3 = react;
  _slicedToArray = react.useRef(isChatLockedOpen);
  react = react.useRef(false);
  let items = [isChatLockedOpen];
  const layoutEffect = react.useLayoutEffect(() => {
    if (ref.current !== isChatLockedOpen) {
      ref.current = isChatLockedOpen;
      if (isChatLockedOpen) {
        const tmp2Result = PanelsNavigationUtils;
        const result = tmp2Result.convertPortraitToLandscapeScreens();
      } else {
        const tmp2Result2 = ChatInputUtils;
        tmp2Result2.dismissKeyboard();
        const obj2 = PanelsNavigationUtils;
        const result1 = obj2.convertLandscapeToPortraitScreens();
      }
      closure_4.current = true;
    }
  }, items);
  const arr2 = tmp5(tmp3[9])(navigation);
  const first = arr2[0];
  let type;
  if (first != null) {
    type = first.type;
  }
  const tmp14 = type === tmp2(tmp3[9]).ChannelScreenType.DEFAULT;
  [first1, closure_6] = obj3.useState(tmp14);
  const tmp17 = _slicedToArray(obj3.useState(tmp14), 2);
  [tmp18, c7] = tmp17;
  ref2 = obj3.useRef(tmp14);
  let items1 = [first1];
  const layoutEffect1 = obj3.useLayoutEffect(() => {
    ref2.current = first1;
  }, items1);
  first2 = arr2[0];
  ref3 = obj3.useRef(first2);
  const items2 = [first2];
  const effect = obj3.useEffect(() => {
    ref3.current = first2;
  }, items2);
  const items3 = [navigation];
  handleExit = obj3.useCallback(() => {
    let name1;
    closure_6(false);
    const state = navigation.getState();
    let index = state.index;
    let name;
    if (state.routes[index] != null) {
      name = tmp3.name;
    }
    let num = 0;
    let num2 = 0;
    if ("channel" === name) {
      do {
        let diff = index - 1;
        let tmp6 = state.routes[diff];
        name1 = undefined;
        if (tmp6 != null) {
          name1 = tmp6.name;
        }
        num = num + 1;
        index = diff;
        num2 = num;
      } while ("channel" === name1);
    }
    if (0 < num2) {
      navigation.pop(num2);
    }
  }, items3);
  first3 = undefined;
  closure_2 = undefined;
  c3 = undefined;
  [first3, closure_2] = obj3.useState(() => {
    const obj = navigation(drawerWidth[9]);
    return obj.isActiveTabsGuilds(navigation.getState());
  });
  [tmp26, c3] = _slicedToArray(obj3.useState(f140365), 2);
  const items4 = [navigation];
  const tmp25 = _slicedToArray(obj3.useState(f140365), 2);
  const effect1 = obj3.useEffect(() => {
    let addListenerResult1;
    let state;
    let obj = navigation(addListenerResult1[10]);
    const rootNavigationRef = obj.getRootNavigationRef();
    let current;
    const tmp = navigation;
    const tmp2 = addListenerResult1;
    if (rootNavigationRef != null) {
      current = rootNavigationRef.current;
    }
    function handleStateChange() {
      const obj = navigation(addListenerResult1[9]);
      addListenerResult1(obj.isActiveTabsGuilds(state.getState()));
    }
    const obj2 = navigation;
    navigation = navigation.addListener("state", handleStateChange);
    let addListenerResult;
    if (current != null) {
      addListenerResult = current.addListener("state", handleStateChange);
    }
    first3 = addListenerResult;
    addListenerResult1 = undefined;
    if (current != null) {
      addListenerResult1 = current.addListener("ready", handleStateChange);
    }
    const tmpResult = tmp(tmp2[9]);
    addListenerResult1(tmpResult.isActiveTabsGuilds(obj2.getState()));
    return () => {
      state();
      if (first3 != null) {
        first3();
      }
      if (addListenerResult1 != null) {
        addListenerResult1();
      }
    };
  }, items4);
  const items5 = [first3];
  const effect2 = obj3.useEffect(() => {
    _undefined(first3);
  }, items5);
  let tmp2Result = tmp2(tmp3[18]);
  let tmp31 = isChatBesideChannelList;
  if (tmp31) {
    tmp31 = tmp26 || tmp30;
  }
  isNavigatorPanelsBesideChannelList = tmp31;
  logger = obj3.useRef(false);
  const items6 = [navigation, handleExit, isChatLockedOpen];
  const callback1 = obj3.useCallback((arg0) => {
    let channelId2;
    let guildId;
    let current = ref2.current;
    closure_6(arg0);
    _undefined(arg0);
    logger.current = false;
    const current2 = ref3.current;
    if (arg0) {
      if (null != current2) {
        if ("channel" !== navigation.getState().routes[navigation.getState(navigation).index].name) {
          obj5 = RootNavigationRef;
          const rootNavigationRef = obj5.getRootNavigationRef();
          let name;
          if (rootNavigationRef != null) {
            const state = rootNavigationRef.getState();
            if (state != null) {
              let index;
              const routes = state.routes;
              if (rootNavigationRef != null) {
                const state1 = rootNavigationRef.getState();
                if (state1 != null) {
                  index = state1.index;
                }
              }
              if (routes[index] != null) {
                name = tmp17.name;
              }
            }
          }
          if ("modal" !== name) {
            tmp3.current = true;
            ({ guildId, channelId: channelId2 } = tmp4.current);
            if (null != guildId) {
              if (isStaticChannelRoute(channelId2)) {
                const obj4 = transitionToChannel;
                const result = obj4.transitionToStaticChannelRoute(guildId, channelId2);
              }
            }
            const obj3 = transitionToChannel;
            obj3.transitionToChannel(channelId2);
          }
        }
      }
    } else {
      let channelId;
      if (current2 != null) {
        channelId = current2.channelId;
      }
      if (current) {
        current = !isChatLockedOpen;
      }
      if (current) {
        current = null != channelId;
      }
      if (current) {
        const obj = conjureDMAppChannel;
        current = obj.isDMAppChannelOpenedFromPin(channelId);
      }
      if (current) {
        const obj2 = conjureDMAppChannel;
        obj2.closeDMAppChannel(channelId);
      }
      callback();
    }
  }, items6);
  const callback2 = obj3.useCallback((arg0) => {
    const tmp = arg0;
    if (tmp) {
      _undefined(true);
    }
  }, []);
  let tmp36 = null != first2;
  const callback3 = obj3.useCallback(() => {
    const ComponentDispatch = ComponentDispatchUtils.ComponentDispatch;
    ComponentDispatch.dispatch(metroImportAll.BOTTOM_CHANNEL_SCREEN_DRAG_START);
    const obj = ChatInputUtils;
    obj.dismissKeyboard();
    let result = null != ref3.current;
    const tmp5 = ref3;
    if (result) {
      result = !ref2.current;
    }
    if (result) {
      const tmpResult = AppChannelTransition;
      result = tmpResult.captureAppChannelPipOrigin(tmp5.current.channelId);
    }
    if (result) {
      _undefined(true);
    }
  }, []);
  if (tmp36) {
    tmp36 = first2.type !== tmp2(tmp3[9]).ChannelScreenType.FALLBACK_RENDERED;
  }
  closure_14 = tmp36;
  let channelId;
  const useIsAppChannelPipZoom = tmp2(tmp3[22]).useIsAppChannelPipZoom;
  tmp2(tmp3[22]);
  if (first2 != null) {
    channelId = first2.channelId;
  }
  let showCreateThread;
  if (first2 != null) {
    showCreateThread = first2.showCreateThread;
  }
  const tmp40 = useIsAppChannelPipZoom(channelId, showCreateThread) && !isChatBesideChannelList;
  let tmp42 = tmp31;
  const tmp5Result = tmp5(tmp3[23]);
  if (tmp31) {
    tmp42 = isChatLockedOpen;
  }
  let obj4 = { canDrag: !tmp42 && tmp36, onVisibilityChange: callback1, onPreMovement: callback2, onDragStart: callback3, startShown: type1 === tmp2(tmp3[9]).ChannelScreenType.DEFAULT, openWidth: tmp46, foldSeam: seam, openAnimationConfig: prop, closeAnimationConfig: prop1 };
  const first4 = arr2[0];
  type1 = undefined;
  if (first4 != null) {
    type1 = first4.type;
  }
  tmp46 = undefined;
  if (tmp31) {
    tmp46 = drawerWidth;
  }
  prop = undefined;
  if (tmp40) {
    prop = tmp2(tmp3[22]).APP_CHANNEL_ZOOM_OPEN_CONFIG;
  }
  prop1 = undefined;
  if (tmp40) {
    prop1 = tmp2(tmp3[22]).APP_CHANNEL_ZOOM_CLOSE_CONFIG;
  }
  const tmp5ResultResult = tmp5Result(obj4);
  panelGestureContext = tmp5ResultResult.panelGestureContext;
  translateX = tmp5ResultResult.translateX;
  movePanel = tmp5ResultResult.movePanel;
  maxWidth = tmp5ResultResult.maxWidth;
  isDraggingRef = tmp5ResultResult.isDraggingRef;
  const items7 = [tmp31, drawerWidth];
  ({ gesture, isDragging } = tmp5ResultResult);
  const effect3 = obj3.useEffect(() => {
    const obj = { isNavigatorPanelsBesideChannelList, drawerWidth };
    logger.log("Chat Layout Changed", obj);
  }, items7);
  const items8 = [panelGestureContext, tmp31];
  obj5 = { handleExit, maxWidth, movePanel, screens: arr2, firstScreen: first2 };
  const memo = obj3.useMemo(() => {
    const obj = { isInMainTabs: true, isNavigatorPanelsBesideChannelList };
    const merged = Object.assign(panelGestureContext);
    return obj;
  }, items8);
  ref4 = obj3.useRef(obj5);
  const effect4 = obj3.useEffect(() => {
    ref4.current = obj5;
  });
  let type2;
  const useEffect = obj3.useEffect;
  if (first2 != null) {
    type2 = first2.type;
  }
  const items9 = [type2, translateX, isDraggingRef];
  const effect5 = useEffect(() => {
    let screens;
    if (!isDraggingRef.current) {
      const current = ref4.current;
      ({ maxWidth, movePanel } = current);
      let type;
      ({ handleExit, screens } = current);
      if (first2 != null) {
        type = first2.type;
      }
      const tmp6 = type === useChannelScreensFromNavigation.ChannelScreenType.DEFAULT;
      const tmp4 = require;
      if (screens.length >= 2) {
        let num4 = 0;
        set = translateX.set;
        if (!tmp6) {
          num4 = maxWidth;
        }
        const result = set(num4);
        closure_6(tmp6);
        _undefined(tmp6);
      } else if (tmp6) {
        if (logger.current) {
          logger.current = false;
          if (translateX.get() === maxWidth) {
            handleExit();
          }
        } else {
          movePanel(true, false, 0, true);
        }
      } else if (movePanel(false, false, 0, false)) {
        const tmp4Result = tmp4(5992);
        tmp4Result.dismissKeyboard();
      }
    }
  }, items9);
  let channelId1;
  const useEffect2 = obj3.useEffect;
  if (first2 != null) {
    channelId1 = first2.channelId;
  }
  const items10 = [channelId1];
  const effect21 = useEffect2(() => {
    const firstScreen = ref4.current.firstScreen;
    let type;
    if (firstScreen != null) {
      type = firstScreen.type;
    }
    if (type === useChannelScreensFromNavigation.ChannelScreenType.BACKGROUND_SAVED) {
      let guildId = firstScreen.guildId;
      const preload = ChannelActionCreatorsDefault.preload;
      ChannelActionCreatorsDefault;
      if (guildId == null) {
        guildId = React4;
      }
      preload(guildId, firstScreen.channelId);
    }
  }, items10);
  const items11 = [movePanel, tmp36];
  callback4 = obj3.useCallback(() => {
    const tmp = closure_14;
    if (tmp) {
      movePanel(true, false, 0, false);
    }
  }, items11);
  const items12 = [callback4, first1, isChatLockedOpen, tmp31];
  if (tmp31) {
    let tmp59;
    let tmp83Result4;
    if (isChatLockedOpen) {
      let num = 1;
      tmp59 = arr2.length <= 1;
    }
    let tmp60 = first1;
    if (!tmp60) {
      tmp60 = tmp26 && isChatLockedOpen;
    }
    const items13 = [isChatLockedOpen, tmp31, maxWidth, translateX];
    const memo1 = obj3.useMemo(() => {
      let tmp = null;
      if (isNavigatorPanelsBesideChannelList) {
        const obj = { translateX, maxWidth, isChatLockedOpen };
        tmp = unpackModuleId(ChannelScreenAnimatedFrameDefault, obj);
      }
      return tmp;
    }, items13);
    const useSharedValue = tmp2(tmp3[26]).useSharedValue;
    let num2 = 0;
    let num3 = 0;
    tmp2(tmp3[26]);
    if (translateX.get() > 0) {
      num3 = -1;
    }
    const sharedValue = useSharedValue(num3);
    const CLAMP = tmp2(tmp3[26]).Extrapolation.CLAMP;
    const items14 = [panelGestureContext, translateX, sharedValue, tmp40, maxWidth, , ];
    const useAnimatedStyle = tmp2(tmp3[26]).useAnimatedStyle;
    tmp2(tmp3[26]);
    items14[5] = tmp2(tmp3[26]).interpolate;
    items14[6] = CLAMP;
    let c0;
    let c1;
    let c2;
    c3 = undefined;
    let c4;
    let c5;
    [tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74] = items14;
    class MainTabsNavigatorPanelTsx1 {
      constructor() {
        let items;
        let items1;
        const value = _undefined.get();
        const tmp2 = value > 0 && _undefined2.get() < 1;
        const tmp4 = c2;
        if (tmp4) {
          let num4 = 1;
          if (c3 > 0) {
            const _Math = Math;
            const _Math2 = Math;
            num4 = Math.max(0, Math.min(1, 1 - value / tmp5));
          }
          let num5 = 0;
          if (tmp2) {
            num5 = 1;
          }
          const obj2 = { opacity: num5, transform: items };
          items = [{ scale: _undefined3(num4, [0, 1], [1, 0.94], c5) }];
          const obj3 = { scale: _undefined3(num4, [0, 1], [1, 0.94], c5) };
          return obj2;
        } else {
          let num2 = 0;
          if (tmp2) {
            num2 = 1;
          }
          const obj = { opacity: num2, transform: items1 };
          items1 = [{ scale: 1 }];
          return obj;
        }
      }
    }
    const items15 = [tmp69, tmp70, tmp71, tmp72, tmp73, tmp74];
    MainTabsNavigatorPanelTsx1.__closure = items15;
    let num4 = 8030760461288;
    MainTabsNavigatorPanelTsx1.__workletHash = 8030760461288;
    MainTabsNavigatorPanelTsx1.__initData = tmp68;
    const animatedStyle = useAnimatedStyle(MainTabsNavigatorPanelTsx1);
    const tmp76 = tmp5(tmp3[27])("channel_list_scrim");
    const tmp2Result9 = tmp2(tmp3[28]);
    const isCustomThemeActive = tmp2Result9.useIsCustomThemeActive();
    const obj6 = { value: memo, children: items16 };
    const Provider = tmp5(tmp3[29]).Provider;
    let tmp80Result = null;
    const tmp2Result10 = tmp2(tmp3[30]);
    if (tmp2Result10.isJankScreenReportingEnabled()) {
      const obj7 = { translateX, maxWidth, channelId: channelId2, showCreateThread: flag2 };
      channelId2 = undefined;
      const tmp5Result4 = tmp5(tmp3[31]);
      const tmp80 = handleExit;
      if (first2 != null) {
        channelId2 = first2.channelId;
      }
      flag2 = undefined;
      if (first2 != null) {
        flag2 = first2.showCreateThread;
      }
      if (flag2 == null) {
        flag2 = false;
      }
      tmp80Result = tmp80(tmp5Result4, obj7);
    }
    items16 = [tmp80Result, ];
    const items17 = [tmp.container, ];
    let containerBackground = !isCustomThemeActive;
    const obj8 = { gesture, children: handleExit(tmp84, obj9) };
    const GestureDetector = tmp2(tmp3[32]).GestureDetector;
    tmp84 = first1;
    if (!isCustomThemeActive) {
      containerBackground = tmp.containerBackground;
    }
    items17[1] = containerBackground;
    obj9 = { style: items17, collapsable: false, children: isNavigatorPanelsBesideChannelList(SidebarCoachmarkOverlay, obj10) };
    SidebarCoachmarkOverlay = tmp2(tmp3[33]).SidebarCoachmarkOverlay;
    const obj11 = { style: items18, accessibilityElementsHidden: tmp85, importantForAccessibility: str2, children: items19 };
    items18 = [tmp.tabsContainer, animatedStyle];
    obj10 = { enabled: tmp26, children: items20 };
    tmp85 = !tmp59;
    const View = tmp5(tmp3[26]).View;
    items19 = [handleExit(tmp5(tmp3[34]), {}), ];
    let tmp83Result;
    if (tmp76) {
      if (!tmp40) {
        const obj12 = { translateX, maxWidth };
        tmp83Result = tmp83(tmp2(tmp3[35]).MainTabsContentScrim, obj12);
      }
    }
    items19[1] = tmp83Result;
    items20 = [isNavigatorPanelsBesideChannelList(View, obj11), , , , ];
    let tmp83Result3 = null;
    if (flag) {
      tmp83Result3 = tmp83(tmp5(tmp3[36]), {});
    }
    items20[1] = tmp83Result3;
    if (arr2.length > 0) {
      const obj13 = { screens: arr2, screenStackActive: tmp60, screenStackVisible: tmp90, navigationTTIStackVisible: tmp60, translateX, isDragging, maxWidth, highestFullyRenderedScreenIndex: sharedValue, shouldFreeze: !tmp31, focusChatPressableComponent: tmp58, firstScreenWidth: tmp92, firstScreenFrame: memo1, useFirstScreenZoomTransition: tmp40 };
      tmp90 = tmp60;
      const tmp5Result5 = tmp5(tmp3[37]);
      if (!tmp60) {
        tmp90 = tmp40 && tmp18;
      }
      if (!tmp90) {
        tmp90 = tmp31;
      }
      if (!tmp60) {
        tmp60 = tmp18;
      }
      tmp92 = undefined;
      if (tmp31) {
        if (isChatLockedOpen) {
          tmp92 = tmp8;
        }
      }
      tmp83Result4 = tmp83(tmp5Result5, obj13);
    } else {
      tmp83Result4 = null;
      if (tmp31) {
        tmp83Result4 = null;
        if (isChatLockedOpen) {
          const obj14 = { children: handleExit(tmp5(tmp3[38]), {}) };
          const BackgroundChatPortal = tmp2(tmp3[18]).BackgroundChatPortal;
          tmp83Result4 = tmp83(BackgroundChatPortal, obj14);
        }
      }
    }
    items20[2] = tmp83Result4;
    items20[3] = handleExit(tmp5(tmp3[39]), { placement: "main-tabs" });
    const obj15 = { placement: "main-tabs", isChannelOpen: first1, activeChannelId: tmp94 };
    tmp94 = undefined;
    const tmp5Result6 = tmp5(tmp3[40]);
    if (first1) {
      let num5 = 1;
      let channelId3;
      if (arr2[arr2.length - 1] != null) {
        channelId3 = tmp95.channelId;
      }
      tmp94 = channelId3;
    }
    items20[4] = handleExit(tmp5Result6, obj15);
    items16[1] = handleExit(GestureDetector, obj8);
    return isNavigatorPanelsBesideChannelList(Provider, obj6);
  }
  tmp59 = !first1;
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsNavigatorPanel.tsx");

export default memoResult;
