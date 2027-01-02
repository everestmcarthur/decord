// Module ID: 18860
// Function ID: 18861
// Name: useMainTabsPanelsGesture
// Dependencies: [19, 12546, 1383, 18861, 12547, 1637, 1503, 1662, 1715, 5952, 6862, 5937, 18862, 7190, 12304, 2]
// Exports: default

// Module 18860 (useMainTabsPanelsGesture)
import _mod1715 from "module_1715" /* 1715 */;
import timing_timing from "timing/timing" /* 5952 */;
import timingPresets from "timingPresets" /* 6862 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import MainTabsNavigatorPanelContext from "MainTabsNavigatorPanelContext" /* 12304 */;
import LaunchPadConstants from "LaunchPadConstants" /* 12546 */;
import react from "react" /* 19 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import PanelsConfig from "PanelsConfig" /* 18861 */;
import size from "module_2" /* 2 */;

let set;

const LaunchPadTypes = LaunchPadConstants.LaunchPadTypes;
let PlatformUtils = PlatformUtils_mod;
PlatformUtils = PlatformUtils.isAndroid();
let closure_6 = PlatformUtils ? PanelsConfig.ANDROID_PANELS_ANIMATION_CONFIG : PanelsConfig.DEFAULT_PANELS_ANIMATION_CONFIG;
let closure_7 = { code: "(function useMainTabsPanelsGestureTsx1(width){let[isDragging,translateX,IS_ANDROID,withTiming,timingInstant,isFoldChange,timingStandard]=this.__closure;if(isDragging.get())return;if(translateX.get()===0)return;if(IS_ANDROID){translateX.set(withTiming(width,timingInstant,'animate-always'));}else{translateX.set(isFoldChange?withTiming(width,timingStandard,'respect-motion-settings'):width);}})" };
let closure_8 = { code: "(function handleAnimationFinish_useMainTabsPanelsGestureTsx2(finished){let[onVisibilityChange,scheduleOnRN,show]=this.__closure;if(!finished)return;if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}})" };
let closure_9 = { code: "(function useMainTabsPanelsGestureTsx3(show,isFling,velocity,force){let[translateX,width,onVisibilityChange,scheduleOnRN,onPreMovement,workletPanelsConfigSwipeSidePanelOpen,workletPanelsConfigNonSwipeSidePanelOpen,workletPanelsConfigSwipeSidePanelClose,workletPanelsConfigNonSwipeSidePanelClose,_worklet_7013338449266_init_data,isTimingConfig,withTiming,withSpring]=this.__closure;if(!force&&translateX.get()!==0&&translateX.get()!==width){return false;}const targetTranslationX=show?0:width;if(translateX.get()===targetTranslationX){if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}return false;}if(onPreMovement!=null){scheduleOnRN(onPreMovement,show);}const animationConfig=show?isFling?workletPanelsConfigSwipeSidePanelOpen:workletPanelsConfigNonSwipeSidePanelOpen:isFling?workletPanelsConfigSwipeSidePanelClose:workletPanelsConfigNonSwipeSidePanelClose;const handleAnimationFinish=function handleAnimationFinish_useMainTabsPanelsGestureTsx2Factory([_worklet_7013338449266_init_data,onVisibilityChange,scheduleOnRN,show]){const handleAnimationFinish=function(finished){if(!finished)return;if(onVisibilityChange!=null){scheduleOnRN(onVisibilityChange,show);}};handleAnimationFinish.__closure=[onVisibilityChange,scheduleOnRN,show];handleAnimationFinish.__workletHash=7013338449266;handleAnimationFinish.__initData=_worklet_7013338449266_init_data;return handleAnimationFinish;}([_worklet_7013338449266_init_data,onVisibilityChange,scheduleOnRN,show]);translateX.set(isTimingConfig(animationConfig)?withTiming(targetTranslationX,animationConfig,'respect-motion-settings',handleAnimationFinish):withSpring(targetTranslationX,{...animationConfig,velocity:velocity},'respect-motion-settings',handleAnimationFinish));return true;})" };
let closure_10 = { code: "(function useMainTabsPanelsGestureTsx4(){let[disallowGesture]=this.__closure;return disallowGesture.get();})" };
let closure_11 = { code: "(function useMainTabsPanelsGestureTsx5(currentDisallow,previousDisallow){let[didJustAllowGesture]=this.__closure;if(currentDisallow===previousDisallow)return;if(currentDisallow)return;didJustAllowGesture.set(true);})" };
let closure_12 = { code: "(function useMainTabsPanelsGestureTsx6(event,manager){let[edgeSwipeOnly,translateX,EDGE_SWIPE_WIDTH,fullSwipeZoneY,closedTrailingEdgeOnly,width,isClosedPanelSwipeTouchStart,closedFullSwipeZoneY,startPosition]=this.__closure;var _closedFullSwipeZoneY;const touch=event.allTouches[0];if(touch==null)return;if(edgeSwipeOnly.get()&&translateX.get()===0&&touch.x>EDGE_SWIPE_WIDTH){const zone=fullSwipeZoneY.get();const inFullSwipeZone=zone!=null&&touch.y>=zone.minY&&touch.y<=zone.maxY;if(!inFullSwipeZone){manager.fail();return;}}if(closedTrailingEdgeOnly&&translateX.get()>=width&&!isClosedPanelSwipeTouchStart(touch.x,touch.y,width,(_closedFullSwipeZoneY=closedFullSwipeZoneY)===null||_closedFullSwipeZoneY===void 0?void 0:_closedFullSwipeZoneY.get())){manager.fail();return;}startPosition.set({x:touch.x,y:touch.y});})" };
let closure_13 = { code: "(function useMainTabsPanelsGestureTsx7(event,manager){let[workletStateBegan,startPosition,GESTURE_MIN_DISTANCE,disallowGesture,translateX,cancelOnSwipeRightFromStart,width,launchPadType,workletLaunchPadTypesGestureEdge,workletLaunchPadTypesGestureFull,windowWidth,LAUNCHPAD_GESTURE_INSET]=this.__closure;if(event.state!==workletStateBegan)return;const touch=event.allTouches[0];if(touch==null)return;const xDiff=touch.x-startPosition.get().x;const xDiffAbs=Math.abs(xDiff);if(xDiffAbs<=GESTURE_MIN_DISTANCE)return;if(disallowGesture.get()){return;}const yDiffAbs=Math.abs(touch.y-startPosition.get().y);if(xDiffAbs<=yDiffAbs||xDiffAbs*xDiffAbs+yDiffAbs*yDiffAbs<GESTURE_MIN_DISTANCE*GESTURE_MIN_DISTANCE){return;}if(xDiff<=0){if(translateX.get()===0){manager.fail();return;}}else{if(cancelOnSwipeRightFromStart===true&&translateX.get()>=width){manager.fail();return;}}const isGestureBasedLaunchPad=launchPadType===workletLaunchPadTypesGestureEdge||launchPadType===workletLaunchPadTypesGestureFull;if(isGestureBasedLaunchPad&&xDiff<0){const launchpadGestureEdge=windowWidth-LAUNCHPAD_GESTURE_INSET;if(launchPadType===workletLaunchPadTypesGestureFull&&startPosition.get().x<launchpadGestureEdge||launchPadType===workletLaunchPadTypesGestureEdge&&startPosition.get().x>=launchpadGestureEdge){manager.fail();return;}}manager.activate();})" };
let closure_14 = { code: "(function useMainTabsPanelsGestureTsx8(){let[isDragging,scheduleOnRN,setIsDraggingRef,onDragStart]=this.__closure;isDragging.set(true);scheduleOnRN(setIsDraggingRef,true);if(onDragStart!=null){scheduleOnRN(onDragStart);}})" };
let closure_15 = { code: "(function useMainTabsPanelsGestureTsx9(e){let[disallowGesture,translateX,width,didJustAllowGesture]=this.__closure;if(disallowGesture.get()){const currentTranslateX=translateX.get();if(currentTranslateX===0||currentTranslateX===width){return;}translateX.set(0);return;}translateX.set(Math.max(0,Math.min(width,translateX.get()+e.changeX)));didJustAllowGesture.set(false);})" };
let closure_16 = { code: "(function useMainTabsPanelsGestureTsx10(e){let[isDragging,disallowGesture,translateX,width,withTiming,timingStandard,didJustAllowGesture,scheduleOnRN,setIsDraggingRef,workletPanelsConfigMinFlingVelocityX,movePanel]=this.__closure;try{if(isDragging.get()&&disallowGesture.get()){const currentTranslateX=translateX.get();if(currentTranslateX!==0&&currentTranslateX!==width){translateX.set(withTiming(0,timingStandard,'respect-motion-settings'));}return;}if(!isDragging.get()||disallowGesture.get()||didJustAllowGesture.get()){return;}}finally{isDragging.set(false);didJustAllowGesture.set(false);scheduleOnRN(setIsDraggingRef,false);}if(Math.abs(e.velocityX)>workletPanelsConfigMinFlingVelocityX){movePanel(e.velocityX<0,true,e.velocityX,true);}else{movePanel(translateX.get()<width/2,false,e.velocityX,true);}})" };
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/useMainTabsPanelsGesture.tsx");

export default function useMainTabsPanelsGesture(canDrag) {
  let closeAnimationConfig;
  let foldSeam;
  let onDragStart;
  let onPreMovement;
  let onVisibilityChange;
  let openAnimationConfig;
  let openWidth;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  canDrag = canDrag.canDrag;
  ({ onVisibilityChange, onDragStart } = canDrag);
  ({ onPreMovement, openWidth, foldSeam } = canDrag);
  const startShown = canDrag.startShown;
  if (foldSeam === undefined) {
    foldSeam = null;
  }
  const cancelOnSwipeRightFromStart = canDrag.cancelOnSwipeRightFromStart;
  let flag = canDrag.closedTrailingEdgeOnly;
  if (flag === undefined) {
    flag = false;
  }
  const closedFullSwipeZoneY = canDrag.closedFullSwipeZoneY;
  ({ openAnimationConfig, closeAnimationConfig } = canDrag);
  openWidth = undefined;
  let sharedValue;
  let sharedValue1;
  let callback;
  let sharedValue2;
  let sharedValue3;
  let sharedValue4;
  let ref;
  let callback1;
  let sharedValue5;
  let sharedValue6;
  let context;
  let memo;
  let tmp2 = foldSeam;
  let tmp = onDragStart;
  let tmp3 = onDragStart(foldSeam[4])();
  let minFlingVelocityX = tmp3;
  const tmp4 = onDragStart(foldSeam[5])();
  closure_7 = tmp4;
  const width = onDragStart(foldSeam[6])().width;
  if (openWidth == null) {
    openWidth = width;
  }
  let tmp5 = canDrag;
  let tmp6 = canDrag(tmp2[7]);
  let num = 0;
  const useSharedValue = tmp6.useSharedValue;
  if (!startShown) {
    num = openWidth;
  }
  sharedValue = useSharedValue(num);
  const tmp5Result = tmp5(tmp2[7]);
  sharedValue1 = tmp5Result.useSharedValue(false);
  let obj2 = cancelOnSwipeRightFromStart;
  ref = cancelOnSwipeRightFromStart.useRef(false);
  let items = [ref];
  callback = cancelOnSwipeRightFromStart.useCallback((current) => {
    ref.current = current;
  }, items);
  const tmp5Result7 = tmp5(tmp2[7]);
  sharedValue2 = tmp5Result7.useSharedValue(false);
  const tmp5Result8 = tmp5(tmp2[7]);
  sharedValue3 = tmp5Result8.useSharedValue(false);
  const tmp5Result9 = tmp5(tmp2[7]);
  sharedValue4 = tmp5Result9.useSharedValue(null);
  ref = cancelOnSwipeRightFromStart.useRef(foldSeam);
  let items1 = [foldSeam, sharedValue1, sharedValue, openWidth];
  const effect = cancelOnSwipeRightFromStart.useEffect(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    ref.current = foldSeam;
    const current = ref.current;
    const tmp = _mod1715;
    const items = [closure_7, sharedValue1, sharedValue, PlatformUtils, , , , ];
    const scheduleOnUI = tmp.scheduleOnUI;
    items[4] = timing_timing.withTiming;
    items[5] = timingPresets.timingInstant;
    items[6] = current !== foldSeam;
    items[7] = timingPresets.timingStandard;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
    function useMainTabsPanelsGestureTsx1(arg0) {
      if (!_undefined.get()) {
        if (0 !== _undefined2.get()) {
          if (c2) {
            const result = set(_undefined3(arg0, c4, "animate-always"));
          } else {
            let tmp5 = arg0;
            if (c5) {
              tmp5 = _undefined3(arg0, c6, "respect-motion-settings");
            }
            const result1 = set(tmp5);
          }
        }
      }
    }
    const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
    useMainTabsPanelsGestureTsx1.__closure = items1;
    useMainTabsPanelsGestureTsx1.__workletHash = 6120850630646;
    useMainTabsPanelsGestureTsx1.__initData = tmp2;
    scheduleOnUI(useMainTabsPanelsGestureTsx1, openWidth);
  }, items1);
  let nonSwipeSidePanelClose = closeAnimationConfig;
  if (closeAnimationConfig == null) {
    const tmp15 = minFlingVelocityX;
    nonSwipeSidePanelClose = minFlingVelocityX.nonSwipeSidePanelClose;
  }
  let nonSwipeSidePanelOpen = openAnimationConfig;
  if (openAnimationConfig == null) {
    const tmp16 = minFlingVelocityX;
    nonSwipeSidePanelOpen = minFlingVelocityX.nonSwipeSidePanelOpen;
  }
  if (closeAnimationConfig == null) {
    const tmp17 = minFlingVelocityX;
    closeAnimationConfig = minFlingVelocityX.swipeSidePanelClose;
  }
  if (openAnimationConfig == null) {
    const tmp18 = minFlingVelocityX;
    openAnimationConfig = minFlingVelocityX.swipeSidePanelOpen;
  }
  let items2 = [openWidth, sharedValue, openWidth, onVisibilityChange, , , , , , , , , , ];
  const useCallback = obj2.useCallback;
  items2[4] = tmp5(tmp2[8]).scheduleOnRN;
  items2[5] = onPreMovement;
  items2[6] = openAnimationConfig;
  items2[7] = nonSwipeSidePanelOpen;
  items2[8] = closeAnimationConfig;
  items2[9] = nonSwipeSidePanelClose;
  items2[10] = width;
  items2[11] = tmp5(tmp2[3]).isTimingConfig;
  items2[12] = tmp5(tmp2[9]).withTiming;
  items2[13] = tmp5(tmp2[11]).withSpring;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items2;
  function useMainTabsPanelsGestureTsx3(arg0, arg1, velocity, arg3) {
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp = arg3;
    if (!tmp) {
      const obj = _undefined;
      if (0 !== _undefined.get()) {
        if (obj.get() !== c1) {
          return false;
        }
      }
    }
    let num2 = 0;
    if (!arg0) {
      num2 = c1;
    }
    const tmp3 = _undefined;
    if (_undefined.get() === num2) {
      if (null != c2) {
        _undefined2(tmp31, arg0);
      }
      return false;
    } else {
      let tmp7;
      let tmp25;
      if (null != c4) {
        _undefined2(tmp35, arg0);
      }
      if (arg0) {
        tmp7 = arg1 ? c5 : c6;
      } else {
        tmp7 = arg1 ? c7 : c8;
      }
      const items = [c9, c2, _undefined2, arg0];
      [tmp12, tmp13, tmp14, tmp15] = items;
      function handleAnimationFinish(arg0) {
        const tmp = arg0 && null != closure_1_0;
        if (tmp) {
          closure_1_1(closure_1_0, closure_1_2);
        }
      }
      const items1 = [tmp13, tmp14, tmp15];
      handleAnimationFinish.__closure = items1;
      handleAnimationFinish.__workletHash = 7013338449266;
      handleAnimationFinish.__initData = tmp12;
      set = tmp3.set;
      if (_undefined3(tmp7)) {
        tmp25 = _undefined4(num2, tmp7, "respect-motion-settings", handleAnimationFinish);
      } else {
        const obj2 = { velocity };
        const merged = Object.assign(tmp7);
        tmp25 = _undefined5(num2, obj2, "respect-motion-settings", handleAnimationFinish);
      }
      const result = set(tmp25);
      return true;
    }
  }
  let items3 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  useMainTabsPanelsGestureTsx3.__closure = items3;
  useMainTabsPanelsGestureTsx3.__workletHash = 13423460951067;
  useMainTabsPanelsGestureTsx3.__initData = tmp19;
  let items4 = [onVisibilityChange, onPreMovement, sharedValue, openWidth, openAnimationConfig, nonSwipeSidePanelOpen, closeAnimationConfig, nonSwipeSidePanelClose];
  callback1 = useCallback(useMainTabsPanelsGestureTsx3, items4);
  const tmp5Result10 = tmp5(tmp2[7]);
  sharedValue5 = tmp5Result10.useSharedValue(false);
  let items5 = [sharedValue, sharedValue2];
  [tmp35, tmp36] = items5;
  function useMainTabsPanelsGestureTsx4() {
    return _undefined.get();
  }
  let items6 = [tmp36];
  useMainTabsPanelsGestureTsx4.__closure = items6;
  useMainTabsPanelsGestureTsx4.__workletHash = 12109375653834;
  useMainTabsPanelsGestureTsx4.__initData = tmp35;
  let items7 = [sharedValue1, sharedValue5];
  let c0;
  [tmp37, tmp38] = items7;
  function useMainTabsPanelsGestureTsx5(arg0, arg1) {
    if (arg0 !== arg1) {
      if (!arg0) {
        const result = _undefined.set(true);
      }
    }
  }
  let items8 = [tmp38];
  useMainTabsPanelsGestureTsx5.__closure = items8;
  useMainTabsPanelsGestureTsx5.__workletHash = 10653285139228;
  useMainTabsPanelsGestureTsx5.__initData = tmp37;
  const tmp5Result11 = tmp5(tmp2[7]);
  const animatedReaction = tmp5Result11.useAnimatedReaction(useMainTabsPanelsGestureTsx4, useMainTabsPanelsGestureTsx5);
  const tmp5Result12 = tmp5(tmp2[7]);
  sharedValue6 = tmp5Result12.useSharedValue({ x: 0, y: 0 });
  context = obj2.useContext(tmp(tmp2[12]));
  let items9 = [tmp4, sharedValue, openWidth, width, sharedValue1, callback1, onDragStart, canDrag, sharedValue6, tmp3, cancelOnSwipeRightFromStart, flag, closedFullSwipeZoneY, sharedValue2, sharedValue3, sharedValue4, callback, context, sharedValue5];
  memo = obj2.useMemo(() => {
    let GESTURE_EDGE;
    let GESTURE_FULL;
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp19;
    let tmp20;
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp35;
    let tmp36;
    let tmp37;
    let tmp38;
    let tmp39;
    let tmp41;
    let tmp42;
    let tmp43;
    let tmp44;
    let tmp45;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp50;
    let tmp51;
    let tmp52;
    let tmp53;
    let tmp54;
    let tmp55;
    let tmp56;
    let tmp57;
    let tmp58;
    let tmp8;
    let tmp9;
    let tmp2 = dependencyMap;
    const BEGAN = LegacyBaseButton.State.BEGAN;
    ({ GESTURE_EDGE, GESTURE_FULL } = LaunchPadTypes);
    minFlingVelocityX = minFlingVelocityX.minFlingVelocityX;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const enabledResult = PanResult.enabled(canDrag);
    let result = enabledResult.requireExternalGestureToFail(context);
    const manualActivation = result.manualActivation;
    let obj3 = PlatformUtils;
    const rect = { top: -closure_7.top, bottom: -closure_7.bottom };
    const manualActivationResult = manualActivation(obj3.isAndroid());
    const items = [closure_12, sharedValue3, , , , , , , , ];
    const tmp5 = sharedValue;
    items[2] = sharedValue;
    const onTouchesDown = manualActivationResult.hitSlop(rect).onTouchesDown;
    manualActivationResult.hitSlop(rect);
    items[3] = MainTabsNavigatorPanelContext.EDGE_SWIPE_WIDTH;
    items[4] = sharedValue4;
    items[5] = flag;
    let tmp6 = openWidth;
    items[6] = openWidth;
    items[7] = MainTabsNavigatorPanelContext.isClosedPanelSwipeTouchStart;
    items[8] = closedFullSwipeZoneY;
    items[9] = sharedValue6;
    [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
    function useMainTabsPanelsGestureTsx6(arg0, fail) {
      let x;
      let y;
      const point = arg0.allTouches[0];
      if (null != point) {
        if (_undefined.get()) {
          if (0 === _undefined2.get()) {
            if (point.x > c2) {
              const value = _undefined3.get();
              fail.fail();
            }
          }
        }
        const tmp6 = c4;
        if (tmp6) {
          if (_undefined2.get() >= c5) {
            ({ x, y } = point);
            let value2;
            const obj = c7;
            const tmp9 = c6;
            if (c7 != null) {
              value2 = obj.get();
            }
            if (!tmp9(x, y, c5, value2)) {
              fail.fail();
            }
          }
        }
        const point1 = { x: null, y: null };
        ({ x: obj2.x, y: obj2.y } = point);
        const result = _undefined4.set(point1);
      }
    }
    const items1 = [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
    useMainTabsPanelsGestureTsx6.__closure = items1;
    useMainTabsPanelsGestureTsx6.__workletHash = 7592334447055;
    useMainTabsPanelsGestureTsx6.__initData = tmp8;
    const items2 = [closure_13, BEGAN, sharedValue6, 12, , , , , , , , , ];
    items2[4] = sharedValue2;
    items2[5] = tmp5;
    items2[6] = cancelOnSwipeRightFromStart;
    items2[7] = tmp6;
    items2[8] = minFlingVelocityX;
    items2[9] = GESTURE_EDGE;
    items2[10] = GESTURE_FULL;
    items2[11] = width;
    items2[12] = 48;
    let c11;
    [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items2;
    function useMainTabsPanelsGestureTsx7(state, fail) {
      if (state.state === c0) {
        const point = state.allTouches[0];
        if (null != point) {
          const diff = point.x - _undefined.get().x;
          const _Math2 = Math;
          const absolute = Math.abs(diff);
          if (absolute > c2) {
            if (!_undefined2.get()) {
              const _Math = Math;
              const absolute1 = Math.abs(point.y - obj.get().y);
              if (absolute > absolute1) {
                if (absolute * absolute + absolute1 * absolute1 >= c2 * c2) {
                  if (diff <= 0) {
                    if (0 === _undefined3.get()) {
                      fail.fail();
                    }
                  } else if (true === c5) {
                    if (_undefined3.get() >= c6) {
                      fail.fail();
                    }
                  }
                  if (c7 === c8) {
                    if (diff < 0) {
                      const diff1 = c10 - c11;
                      fail.fail();
                    }
                  }
                  fail.activate();
                }
              }
            }
          }
        }
      }
    }
    const items3 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
    useMainTabsPanelsGestureTsx7.__closure = items3;
    useMainTabsPanelsGestureTsx7.__workletHash = 445475591091;
    useMainTabsPanelsGestureTsx7.__initData = tmp19;
    const onTouchesDownResult = onTouchesDown(useMainTabsPanelsGestureTsx6);
    const items4 = [closure_14, sharedValue1, , , ];
    const onStart = onTouchesDownResult.onTouchesMove(useMainTabsPanelsGestureTsx7).onStart;
    const tmp33 = sharedValue1;
    onTouchesDownResult.onTouchesMove(useMainTabsPanelsGestureTsx7);
    items4[2] = _mod1715.scheduleOnRN;
    items4[3] = callback;
    items4[4] = onDragStart;
    [tmp35, tmp36, tmp37, tmp38, tmp39] = items4;
    function useMainTabsPanelsGestureTsx8() {
      const result = _undefined.set(true);
      _undefined2(c2, true);
      const tmp2 = _undefined2;
      if (null != c3) {
        tmp2(c3);
      }
    }
    const items5 = [tmp36, tmp37, tmp38, tmp39];
    useMainTabsPanelsGestureTsx8.__closure = items5;
    useMainTabsPanelsGestureTsx8.__workletHash = 15588107934398;
    useMainTabsPanelsGestureTsx8.__initData = tmp35;
    let tmp34 = callback;
    const items6 = [closure_15, tmp18, tmp5, tmp6, sharedValue5];
    [tmp41, tmp42, tmp43, tmp44, tmp45] = items6;
    function useMainTabsPanelsGestureTsx9(changeX) {
      if (_undefined.get()) {
        const value = obj.get();
        if (0 !== value) {
          if (value !== c2) {
            const result = obj.set(0);
          }
        }
      } else {
        const _Math = Math;
        const _Math2 = Math;
        const result1 = obj.set(Math.max(0, Math.min(c2, obj.get() + changeX.changeX)));
        const result2 = _undefined2.set(false);
      }
    }
    const items7 = [tmp42, tmp43, tmp44, tmp45];
    useMainTabsPanelsGestureTsx9.__closure = items7;
    useMainTabsPanelsGestureTsx9.__workletHash = 13482277131208;
    useMainTabsPanelsGestureTsx9.__initData = tmp41;
    const onStartResult = onStart(useMainTabsPanelsGestureTsx8);
    const items8 = [closure_16, tmp33, tmp18, tmp5, tmp6, , , , , , , ];
    const onFinalize = onStartResult.onChange(useMainTabsPanelsGestureTsx9).onFinalize;
    onStartResult.onChange(useMainTabsPanelsGestureTsx9);
    items8[5] = timing_timing.withTiming;
    items8[6] = timingPresets.timingStandard;
    items8[7] = sharedValue5;
    items8[8] = _mod1715.scheduleOnRN;
    items8[9] = tmp34;
    items8[10] = minFlingVelocityX;
    items8[11] = callback1;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    let c8;
    let c9;
    let c10;
    [tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58] = items8;
    function useMainTabsPanelsGestureTsx10(velocityX) {
      try {
        if (_undefined.get()) {
          if (_undefined2.get()) {
            const value = _undefined3.get();
            let tmp34 = 0 !== value;
            const obj3 = _undefined3;
            if (tmp34) {
              tmp34 = tmp33 !== c3;
            }
            if (tmp34) {
              const result = obj3.set(_undefined4(0, c5, "respect-motion-settings"));
            }
            const result1 = obj.set(false);
            const result2 = _undefined5.set(false);
            _undefined6(c8, false);
          }
        }
        if (_undefined.get()) {
          if (!_undefined2.get()) {
            const obj2 = _undefined5;
            if (!_undefined5.get()) {
              const result3 = obj.set(false);
              const result4 = obj2.set(false);
              _undefined6(c8, false);
              const _Math = Math;
              if (Math.abs(velocityX.velocityX) > c9) {
                _undefined7(velocityX.velocityX < 0, true, velocityX.velocityX, true);
              } else {
                _undefined7(_undefined3.get() < c3 / 2, false, velocityX.velocityX, true);
              }
            }
          }
        }
        const result5 = obj.set(false);
        const result6 = _undefined5.set(false);
        _undefined6(c8, false);
      } catch (tmp49) {
        const result7 = _undefined.set(false);
        const result8 = _undefined5.set(false);
        _undefined6(c8, false);
        throw tmp49;
      }
    }
    const items9 = [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58];
    useMainTabsPanelsGestureTsx10.__closure = items9;
    useMainTabsPanelsGestureTsx10.__workletHash = 7800609196313;
    useMainTabsPanelsGestureTsx10.__initData = tmp47;
    return onFinalize(useMainTabsPanelsGestureTsx10);
  }, items9);
  const items10 = [memo, sharedValue2, sharedValue3, sharedValue4, sharedValue];
  let obj = { gesture: memo, panelGestureContext: obj2.useMemo(() => ({ gesture: memo, disallowGesture: sharedValue2, edgeSwipeOnly: sharedValue3, fullSwipeZoneY: sharedValue4, translateX: sharedValue }), items10), isDragging: sharedValue1, translateX: sharedValue, movePanel: callback1, maxWidth: openWidth, isDraggingRef: ref };
  return obj;
};
