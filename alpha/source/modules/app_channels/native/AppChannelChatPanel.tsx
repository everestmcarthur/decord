// Module ID: 20013
// Function ID: 20014
// Name: AppChannelChatPanel
// Dependencies: [32, 19, 17, 9311, 1071, 9286, 21, 5398, 575, 5992, 1507, 1635, 6215, 1637, 9301, 5547, 12585, 1662, 9247, 572, 18860, 9112, 12304, 5935, 20014, 19585, 7190, 19578, 7827, 9287, 15320, 9304, 12261, 2]
// Exports: default

// Module 20013 (AppChannelChatPanel)
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import KeyboardUIStore from "KeyboardUIStore" /* 1507 */;
import KeyboardTypes from "KeyboardTypes" /* 1635 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import MessageManagerDefault from "MessageManager" /* 9247 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native_mod from "react-native" /* 17 */;
import AppChannelChatPanelStore from "AppChannelChatPanelStore" /* 9311 */;
import Constants from "Constants" /* 1071 */;
import react_native_mod2 from "react-native" /* 9286 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let constants4, gesture;

let ONYX_BORDER_WIDTH;
let StyleSheet;
let c10;
let c9;
let closure_12;
let closure_15;
let closure_16;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let unpackModuleId;
let react = react_mod;
let react_native = react_native_mod2;
({ View: hasOwnProperty, StyleSheet } = react_native);
({ registerAppChannelChatPanelController: metroRequire, setAppChannelChatPanelOpenState: metroImportDefault } = AppChannelChatPanelStore);
({ AnalyticsObjectTypes: metroImportAll, AnalyticsObjects: c9, AnalyticsSections: c10, ME: unpackModuleId, ThemeTypes: closure_12 } = Constants);
react_native = react_native_mod2;
({ MIN_HEADER_HEIGHT: map1, ONYX_BORDER_WIDTH } = react_native);
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, appContent: { flex: 1 }, chatPanel: obj2, onyxBorder: obj3, onyxRightOverflow: { right: -ONYX_BORDER_WIDTH }, headerWrapper: obj4, headerActions: obj5, chatBody: obj6 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { borderLeftWidth: ONYX_BORDER_WIDTH, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { zIndex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, flexDirection: "row", alignItems: "center", flexShrink: 0, borderBottomWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj5 = { marginRight: nativeDefault.space.PX_16 };
obj6 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
let closure_17 = createStyles(obj);
let closure_18 = { code: "(function AppChannelChatPanelTsx1(){let[maxWidth,translateX]=this.__closure;return maxWidth-translateX.get();})" };
let closure_19 = { code: "(function AppChannelChatPanelTsx2(){let[shownPixels]=this.__closure;return shownPixels.get()>0;})" };
let closure_20 = { code: "(function AppChannelChatPanelTsx3(isVisible,wasVisible){let[mainDisallowGesture,stackDisallowGesture,panelDisallowGesture]=this.__closure;var _stackDisallowGesture;if(isVisible===wasVisible)return;mainDisallowGesture.set(isVisible);(_stackDisallowGesture=stackDisallowGesture)===null||_stackDisallowGesture===void 0||_stackDisallowGesture.set(isVisible);if(!isVisible){panelDisallowGesture.set(false);}})" };
let closure_21 = { code: "(function AppChannelChatPanelTsx4(){let[isChatLockedOpen,mainTranslateX,stackTranslateX]=this.__closure;return!isChatLockedOpen&&mainTranslateX.get()>0||stackTranslateX!=null&&stackTranslateX.get()>0;})" };
let closure_22 = { code: "(function AppChannelChatPanelTsx5(isInactive,wasInactive){let[panelDisallowGesture]=this.__closure;if(isInactive===wasInactive)return;panelDisallowGesture.set(isInactive);})" };
let closure_23 = { code: "(function AppChannelChatPanelTsx6(){let[theme,workletThemeTypesOnyx,isChatBesideChannelList,translateX,ONYX_BORDER_WIDTH]=this.__closure;if(theme!==workletThemeTypesOnyx||isChatBesideChannelList)return translateX.get();return translateX.get()-ONYX_BORDER_WIDTH;})" };
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelChatPanel.tsx");

export default function AppChannelChatPanel(channel) {
  let children;
  let headerWrapper;
  let isChatBesideChannelList;
  let isChatLockedOpen;
  let isDragging;
  let items26;
  let items27;
  let items29;
  let maxWidth;
  let movePanel;
  let obj13;
  let obj5;
  let panelGestureContext;
  let screenIndex;
  let str;
  let str2;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp2Result;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp67Result;
  let tmp72;
  let tmp73;
  let translateX;
  channel = channel.channel;
  let isActive = channel.isActive;
  const canOpenChat = channel.canOpenChat;
  const bottomBarZone = channel.bottomBarZone;
  gesture = undefined;
  movePanel = undefined;
  let derivedStateFromSharedValue;
  let gesture2;
  let disallowGesture;
  let gesture1;
  let disallowGesture1;
  let disallowGesture2;
  let callback4;
  let callback5;
  let closure_25;
  let ref3;
  ({ screenIndex, children } = channel);
  let tmp = derivedStateFromSharedValue();
  react = tmp;
  let tmp2 = isActive;
  let tmp4 = isActive(canOpenChat[12])();
  let closure_5 = tmp4;
  const top = isActive(canOpenChat[13])().top;
  let obj = channel(canOpenChat[14]);
  const gradientTop = obj.useGradientTop();
  ({ isChatBesideChannelList, isChatLockedOpen } = isActive(canOpenChat[15])());
  const tmp7 = isActive(canOpenChat[15])();
  const tmp8 = isActive(canOpenChat[16])(screenIndex);
  let closure_8 = tmp8;
  let obj2 = react;
  let items = [tmp4, tmp8];
  const ref = react.useRef(null);
  const memo = react.useMemo(() => {
    let sum;
    if (closure_5 === ref.ONYX) {
      sum = closure_8 + ONYX_BORDER_WIDTH;
    } else {
      sum = closure_8;
    }
    return sum;
  }, items);
  let obj3 = channel(canOpenChat[17]);
  const sharedValue = obj3.useSharedValue(bottomBarZone);
  const items1 = [bottomBarZone, sharedValue];
  const effect = react.useEffect(() => {
    const result = sharedValue.set(bottomBarZone);
  }, items1);
  const tmp13 = bottomBarZone(react.useState(false), 2);
  let current = tmp13[0];
  let closure_11 = tmp13[1];
  constants4 = react.useRef(false);
  const ref2 = react.useRef(false);
  const items2 = [current];
  const layoutEffect = react.useLayoutEffect(() => {
    ref.current = current;
  }, items2);
  const callback = react.useCallback(() => {
    if (!ref.current) {
      tmp.current = true;
      closure_11(true);
    }
  }, []);
  const items3 = [, , ];
  ({ guild_id: arr4[0], id: arr4[1] } = channel);
  items3[2] = callback;
  const items4 = [callback];
  const callback1 = react.useCallback(() => {
    const obj = ChatInputUtils;
    obj.dismissKeyboard();
    const obj2 = ChatInputUtils;
    if (null != obj2.getBestActiveInput()) {
      const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
      const setKeyboardType = KeyboardUIStore.setKeyboardType;
      KeyboardUIStore;
      setKeyboardType(obj3);
    }
    callback();
    if (!ref2.current) {
      let guild_id = null;
      const fetchMessages = MessageManagerDefault.fetchMessages;
      MessageManagerDefault;
      if (channel.guild_id !== unpackModuleId) {
        guild_id = tmp9.guild_id;
      }
      const obj4 = { guildId: guild_id, channelId: channel.id };
      const messages = fetchMessages(obj4);
    }
  }, items3);
  const items5 = [channel.id];
  const callback2 = react.useCallback((arg0) => {
    const tmp = arg0;
    if (tmp) {
      callback();
    } else {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
      const obj2 = ChatInputUtils;
      if (null != obj2.getBestActiveInput()) {
        const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
        const setKeyboardType = KeyboardUIStore.setKeyboardType;
        KeyboardUIStore;
        setKeyboardType(obj3);
      }
    }
  }, items4);
  const callback3 = react.useCallback((arg0) => {
    let obj5;
    metroImportDefault(channel.id, arg0);
    const tmp = channel;
    if (arg0) {
      const obj3 = { type: "TRY_ACK", location: obj5, channelId: tmp.id };
      obj5 = { section: current.CHANNEL, object: sharedValue.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH, objectType: metroImportAll.ACK_AUTOMATIC };
      const obj4 = DispatcherDefault;
      obj4.dispatch(obj3);
    } else {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
      const obj2 = ChatInputUtils;
      if (null != obj2.getBestActiveInput()) {
        const obj6 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
        const setKeyboardType = KeyboardUIStore.setKeyboardType;
        KeyboardUIStore;
        setKeyboardType(obj6);
      }
      closure_11(false);
    }
  }, items5);
  let tmp21 = isActive;
  const tmp20 = isActive(canOpenChat[20]);
  if (isActive) {
    tmp21 = canOpenChat;
  }
  const tmp20Result = tmp20({ canDrag: tmp21, onDragStart: callback1, onPreMovement: callback2, onVisibilityChange: callback3, startShown: false, cancelOnSwipeRightFromStart: true, closedTrailingEdgeOnly: true, closedFullSwipeZoneY: sharedValue, openWidth: memo });
  gesture = tmp20Result.gesture;
  ({ translateX, movePanel } = tmp20Result);
  ({ maxWidth, panelGestureContext, isDragging } = tmp20Result);
  const items6 = [gesture2, maxWidth, translateX];
  let c0;
  let c1;
  [tmp23, tmp24, tmp25] = items6;
  const tmp5Result = channel(canOpenChat[17]);
  class AppChannelChatPanelTsx1 {
    constructor() {
      return c0 - _undefined.get();
    }
  }
  const items7 = [tmp24, tmp25];
  AppChannelChatPanelTsx1.__closure = items7;
  AppChannelChatPanelTsx1.__workletHash = 7155861442218;
  AppChannelChatPanelTsx1.__initData = tmp23;
  const derivedValue = tmp5Result.useDerivedValue(AppChannelChatPanelTsx1);
  const tmp5Result7 = channel(canOpenChat[21]);
  derivedStateFromSharedValue = tmp5Result7.useDerivedStateFromSharedValue(derivedValue, (arg0) => arg0 > 0);
  const items8 = [derivedStateFromSharedValue];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    ref2.current = derivedStateFromSharedValue;
  }, items8);
  const context = obj2.useContext(tmp2(tmp3[22]));
  gesture2 = context.gesture;
  disallowGesture = context.disallowGesture;
  const translateX2 = context.translateX;
  const context1 = obj2.useContext(tmp5(tmp3[22]).MainTabsChannelScreenStackContext);
  gesture1 = undefined;
  if (context1 != null) {
    gesture1 = context1.gesture;
  }
  disallowGesture1 = undefined;
  if (context1 != null) {
    disallowGesture1 = context1.disallowGesture;
  }
  let translateX1;
  if (context1 != null) {
    translateX1 = context1.translateX;
  }
  disallowGesture2 = panelGestureContext.disallowGesture;
  const items9 = [gesture, gesture2, gesture1];
  const memo1 = obj2.useMemo(() => {
    let result;
    if (null == gesture1) {
      result = gesture.simultaneousWithExternalGesture(gesture2);
    } else {
      result = gesture.simultaneousWithExternalGesture(gesture2, tmp);
    }
    return result;
  }, items9);
  const items10 = [disallowGesture, derivedValue];
  c0 = undefined;
  [tmp35, tmp36] = items10;
  const tmp5Result8 = channel(canOpenChat[17]);
  class AppChannelChatPanelTsx2 {
    constructor() {
      return _undefined.get() > 0;
    }
  }
  const items11 = [tmp36];
  AppChannelChatPanelTsx2.__closure = items11;
  AppChannelChatPanelTsx2.__workletHash = 5592977887302;
  AppChannelChatPanelTsx2.__initData = tmp35;
  const items12 = [gesture1, disallowGesture, disallowGesture1, disallowGesture2];
  c0 = undefined;
  c1 = undefined;
  let c2;
  [tmp37, tmp38, tmp39, tmp40] = items12;
  class AppChannelChatPanelTsx3 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        const result = _undefined.set(arg0);
        const obj = c1;
        if (c1 != null) {
          const result1 = obj.set(arg0);
        }
        if (!arg0) {
          const result2 = _undefined2.set(false);
        }
      }
    }
  }
  const items13 = [tmp38, tmp39, tmp40];
  AppChannelChatPanelTsx3.__closure = items13;
  AppChannelChatPanelTsx3.__workletHash = 8815458654532;
  AppChannelChatPanelTsx3.__initData = tmp37;
  const animatedReaction = tmp5Result8.useAnimatedReaction(AppChannelChatPanelTsx2, AppChannelChatPanelTsx3);
  const items14 = [disallowGesture1, isChatLockedOpen, translateX2, translateX1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp42, tmp43, tmp44, tmp45] = items14;
  const tmp5Result9 = channel(canOpenChat[17]);
  class AppChannelChatPanelTsx4 {
    constructor() {
      let tmp = !c0 && _undefined.get() > 0;
      if (!tmp) {
        let tmp4 = null != c2;
        const obj = c2;
        if (tmp4) {
          tmp4 = obj.get() > 0;
        }
        tmp = tmp4;
      }
      return tmp;
    }
  }
  const items15 = [tmp43, tmp44, tmp45];
  AppChannelChatPanelTsx4.__closure = items15;
  AppChannelChatPanelTsx4.__workletHash = 7283707335361;
  AppChannelChatPanelTsx4.__initData = tmp42;
  const items16 = [disallowGesture2, disallowGesture2];
  c0 = undefined;
  [tmp46, tmp47] = items16;
  class AppChannelChatPanelTsx5 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        const result = _undefined.set(arg0);
      }
    }
  }
  const items17 = [tmp47];
  AppChannelChatPanelTsx5.__closure = items17;
  AppChannelChatPanelTsx5.__workletHash = 1877507336110;
  AppChannelChatPanelTsx5.__initData = tmp46;
  const animatedReaction1 = tmp5Result9.useAnimatedReaction(AppChannelChatPanelTsx4, AppChannelChatPanelTsx5);
  const tmp5Result10 = channel(canOpenChat[23]);
  const unmountEffect = tmp5Result10.useUnmountEffect(() => {
    const result = disallowGesture2.set(false);
    const result1 = disallowGesture.set(false);
    const obj = disallowGesture1;
    if (disallowGesture1 != null) {
      const result2 = obj.set(false);
    }
  });
  const items18 = [canOpenChat, callback, movePanel];
  callback4 = obj2.useCallback(() => {
    const tmp = canOpenChat;
    if (tmp) {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
      callback();
      movePanel(true, false, 0, true);
    }
  }, items18);
  const items19 = [movePanel];
  callback5 = obj2.useCallback(() => {
    const obj = ChatInputUtils;
    obj.dismissKeyboard();
    const obj2 = ChatInputUtils;
    if (null != obj2.getBestActiveInput()) {
      const obj3 = { type: KeyboardTypes.KeyboardTypes.SYSTEM };
      const setKeyboardType = KeyboardUIStore.setKeyboardType;
      KeyboardUIStore;
      setKeyboardType(obj3);
    }
    movePanel(false, false, 0, true);
  }, items19);
  closure_25 = obj2.useRef({ open: callback4, close: callback5 });
  const items20 = [callback4, callback5];
  const layoutEffect2 = obj2.useLayoutEffect(() => {
    const obj = { open: callback4, close: callback5 };
    closure_25.current = obj;
  }, items20);
  const items21 = [canOpenChat, isActive, channel.id];
  const effect1 = obj2.useEffect(() => {
    const tmp = canOpenChat;
    if (tmp) {
      const tmp2 = isActive;
      if (tmp2) {
        const obj = {
          open() {
                current = ref.current;
                return current.open();
              },
          close() {
                current = ref.current;
                return current.close();
              }
        };
        return metroRequire(channel.id, obj);
      }
    }
  }, items21);
  ref3 = obj2.useRef(isActive);
  const items22 = [canOpenChat, isActive, derivedStateFromSharedValue, callback5];
  const effect2 = obj2.useEffect(() => {
    current = ref3.current;
    ref3.current = isActive;
    let tmp = !canOpenChat;
    if (canOpenChat) {
      if (current) {
        current = !isActive;
      }
      tmp = current;
    }
    if (tmp) {
      tmp = derivedStateFromSharedValue;
    }
    if (tmp) {
      callback5();
    }
  }, items22);
  tmp2(canOpenChat[24])({ channel, isActive, isChatOpen: derivedStateFromSharedValue, onCloseChat: callback5 });
  const ONYX = constants4.ONYX;
  const items23 = [callback4, tmp4, ONYX, isChatBesideChannelList, translateX, callback];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  [tmp57, tmp58, tmp59, tmp60, tmp61, tmp62] = items23;
  const tmp5Result11 = channel(canOpenChat[17]);
  class AppChannelChatPanelTsx6 {
    constructor() {
      if (c0 === c1) {
        let diff;
        const tmp = c2;
        if (!tmp) {
          diff = _undefined.get() - c4;
        }
        return diff;
      }
      diff = _undefined.get();
    }
  }
  const items24 = [tmp58, tmp59, tmp60, tmp61, tmp62];
  AppChannelChatPanelTsx6.__closure = items24;
  AppChannelChatPanelTsx6.__workletHash = 3793543141880;
  AppChannelChatPanelTsx6.__initData = tmp57;
  const derivedValue1 = tmp5Result11.useDerivedValue(AppChannelChatPanelTsx6);
  const items25 = [tmp.headerWrapper, gradientTop, top];
  const tmp5Result12 = channel(canOpenChat[25]);
  const mainTabsChannelScreenStyles = tmp5Result12.useMainTabsChannelScreenStyles(isDragging, derivedValue1, maxWidth);
  const memo2 = obj2.useMemo(() => {
    const items = [headerWrapper.headerWrapper, gradientTop, ];
    const obj = { paddingTop: top, minHeight: top + map1 };
    items[2] = obj;
    return items;
  }, items25);
  let obj4 = { gesture: memo1, children: movePanel(closure_5, obj5) };
  obj5 = { style: tmp.container, children: items27 };
  let obj6 = { style: tmp.appContent, accessibilityElementsHidden: derivedStateFromSharedValue, importantForAccessibility: str, children: items26 };
  const GestureDetector = tmp5(tmp3[26]).GestureDetector;
  str = undefined;
  if (derivedStateFromSharedValue) {
    str = "no-hide-descendants";
  }
  items26 = [children, gesture(tmp5(tmp3[27]).MainTabsContentScrim, { translateX: derivedValue1, maxWidth })];
  items27 = [movePanel(closure_5, obj6), ];
  const items28 = [mainTabsChannelScreenStyles, tmp.chatPanel, , ];
  let onyxBorder;
  const View = tmp2(tmp3[17]).View;
  if (tmp4 === constants4.ONYX) {
    onyxBorder = tmp.onyxBorder;
  }
  items28[2] = onyxBorder;
  let onyxRightOverflow;
  if (!isChatBesideChannelList) {
    if (tmp4 === constants4.ONYX) {
      onyxRightOverflow = tmp.onyxRightOverflow;
    }
  }
  const obj7 = { style: items28, pointerEvents: str2, accessibilityElementsHidden: tmp72, importantForAccessibility: "no-hide-descendants", onAccessibilityEscape: tmp73, children: tmp67Result };
  items28[3] = onyxRightOverflow;
  str2 = "none";
  if (derivedStateFromSharedValue) {
    str2 = "auto";
  }
  tmp73 = undefined;
  tmp72 = !derivedStateFromSharedValue;
  if (derivedStateFromSharedValue) {
    tmp73 = callback5;
  }
  tmp67Result = null;
  if (current) {
    const obj8 = { style: memo2, children: items29 };
    const LayerScope = tmp5(tmp3[28]).LayerScope;
    const obj9 = { onPress: callback5 };
    items29 = [gesture(tmp5(tmp3[29]).PressableNavigatorBackIcon, obj9), , ];
    const obj10 = { channelId: channel.id, isNavigationScreen: true, screenIndex: "channel-secondary-view-chat" };
    items29[1] = gesture(tmp2(canOpenChat[30]), obj10);
    const obj11 = { containerStyle: tmp.headerActions, channelId: channel.id, isNavigationScreen: true, screenIndex: "channel-secondary-view-chat" };
    items29[2] = gesture(tmp2(canOpenChat[31]), obj11);
    const items30 = [movePanel(closure_5, obj8), ];
    const obj12 = { style: tmp.chatBody, children: gesture(tmp2Result, obj13) };
    obj13 = { guildId: null, channelId: null, isActive, chatInputRef: ref, screenIndex: "channel-secondary-view-chat" };
    ({ guild_id: obj20.guildId, id: obj20.channelId } = channel);
    tmp2Result = tmp2(tmp3[32]);
    if (isActive) {
      isActive = derivedStateFromSharedValue;
    }
    const obj14 = { children: items30 };
    items30[1] = gesture(closure_5, obj12);
    tmp67Result = tmp67(LayerScope, obj14);
  }
  items27[1] = gesture(View, obj7);
  return gesture(GestureDetector, obj4);
};
