// Module ID: 12340
// Function ID: 12341
// Name: AppChannelTransition
// Dependencies: [19, 5579, 5250, 1071, 5580, 21, 5588, 12325, 6904, 7908, 504, 12341, 1662, 7610, 1503, 1637, 12342, 1715, 575, 2]
// Exports: AppChannelTransitionProvider, captureAppChannelPipOrigin, clearAllAppChannelTransitionOrigins, computeAppChannelZoomStart, getAppChannelTransitionOriginEntry, registerAppChannelPipRect, setAppChannelTransitionOrigin, unregisterAppChannelPipRect, useAppChannelZoomTransitionStyles, useIsAppChannelPipZoom

// Module 12340 (AppChannelTransition)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import _mod1662 from "module_1662" /* 1662 */;
import conjureAppPictureInPictureLayout from "conjureAppPictureInPictureLayout" /* 12341 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5579 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7610 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_0, importDefault, set;

let ReanimatedHelperTypes;
let metroImportAll;
let metroImportDefault;
let tmp10;
let tmp11;
let tmp12;
let tmp13;
let tmp14;
let tmp15;
let tmp6;
let tmp7;
let tmp8;
let tmp9;
function notifyOriginListeners(id, arg1) {
  const value = map1.get(id);
  if (null != value) {
    for (const item10010 of value) {
      let item10010Result = item10010(arg1);
      continue;
    }
  }
}
function clearAppChannelTransitionOrigin(id) {
  const obj = map;
  if (map.has(id)) {
    obj.delete(id);
    notifyOriginListeners(id, null);
  }
}
function arePipLayoutMetasEqual(width, width2) {
  let tmp = width === width2;
  if (!tmp) {
    tmp = null != width && null != width2 && width.width === width2.width && width.height === width2.height && width.stackOffset === width2.stackOffset;
  }
  return tmp;
}
const ChannelTypes = Constants.ChannelTypes;
({ asLaunched: metroImportDefault, getPipOrientationLockStateForFrame: metroImportAll } = FramesConstants);
const jsx = Fragment.jsx;
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let items = [{ code: "(function computeAppChannelZoomStart_AppChannelTransitionTsx1(origin,cardSize,windowHeight){let[FALLBACK_CENTERED_START_SCALE,MIN_PIP_START_SCALE,MAX_PIP_START_SCALE]=this.__closure;const cardWidth=Math.max(1,cardSize.width);const cardHeight=Math.max(1,cardSize.height);const rect=origin==null?null:'rect'in origin?origin.rect:origin;if(rect==null||rect.width<=0||rect.height<=0){return{translateX:0,translateY:0,scale:FALLBACK_CENTERED_START_SCALE,scaleY:FALLBACK_CENTERED_START_SCALE,isPip:false};}const cardCenterX=cardWidth/2;const cardCenterY=cardHeight/2;const maxY=Math.max(cardHeight,windowHeight);const originCenterX=Math.max(0,Math.min(cardWidth,rect.x+rect.width/2));const originCenterY=Math.max(0,Math.min(maxY,rect.y+rect.height/2));const widthRatio=rect.width/cardWidth;const heightRatio=rect.height/cardHeight;const scale=Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,widthRatio));const pipAspectRatio=scale>0?heightRatio/scale:1;const scaleY=pipAspectRatio>=0.8&&pipAspectRatio<=1.25?Math.max(MIN_PIP_START_SCALE,Math.min(MAX_PIP_START_SCALE,heightRatio)):scale;return{translateX:originCenterX-cardCenterX,translateY:originCenterY-cardCenterY,scale:scale,scaleY:scaleY,isPip:true};})" }, 0.88, 0.15, 0.85];
[tmp6, tmp7, tmp8, tmp9] = items;
function computeAppChannelZoomStart(rect, width, arg2) {
  let bound6;
  const bound = Math.max(1, width.width);
  const bound1 = Math.max(1, width.height);
  let tmp3 = null;
  if (null != rect) {
    if ("rect" in rect) {
      rect = rect.rect;
    }
    tmp3 = rect;
  }
  if (null != tmp3) {
    if (tmp3.width > 0) {
      if (tmp3.height > 0) {
        const _Math3 = Math;
        const _Math4 = Math;
        const _Math5 = Math;
        const bound2 = Math.max(bound1, arg2);
        const _Math6 = Math;
        const _Math7 = Math;
        const bound3 = Math.max(0, Math.min(bound, tmp3.x + tmp3.width / 2));
        const result = tmp3.height / bound1;
        const _Math8 = Math;
        const _Math9 = Math;
        const bound4 = Math.max(0, Math.min(bound2, tmp3.y + tmp3.height / 2));
        const bound5 = Math.max(c1, Math.min(c2, tmp3.width / bound));
        let num = 1;
        const tmp10 = c1;
        const tmp11 = c2;
        if (bound5 > 0) {
          num = result / bound5;
        }
        const obj = { translateX: bound3 - bound / 2, translateY: bound4 - bound1 / 2, scale: bound5, scaleY: bound6, isPip: true };
        bound6 = bound5;
        if (num >= 0.8) {
          bound6 = bound5;
          if (num <= 1.25) {
            const _Math = Math;
            const _Math2 = Math;
            bound6 = Math.max(tmp10, Math.min(tmp11, result));
          }
        }
        return obj;
      }
    }
  }
  return { translateX: 0, translateY: 0, scale: _undefined, scaleY: _undefined, isPip: false };
}
let items1 = [tmp7, tmp8, tmp9];
computeAppChannelZoomStart.__closure = items1;
computeAppChannelZoomStart.__workletHash = 14120718987751;
computeAppChannelZoomStart.__initData = tmp6;
let items2 = [{ code: "(function resolveCardZoomFrame_AppChannelTransitionTsx2({progress:progress,origin:origin,pipMeta:pipMeta,pipSpecs:pipSpecs,cardSize:cardSize,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:radiusXl,radiusLg:radiusLg}){let[getPictureInPictureBounds,getStackedPosition,computeAppChannelZoomStart,interpolate,Extrapolation]=this.__closure;let activeOrigin=origin;if(activeOrigin==null&&pipMeta!=null){const size={width:pipMeta.width,height:pipMeta.height};const bounds=getPictureInPictureBounds({windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,size:size,topAvoidance:pipSpecs.top,bottomAvoidance:pipSpecs.bottom});const pos=getStackedPosition(pipMeta.stackOffset,bounds);activeOrigin={rect:{x:pos.x,y:pos.y,width:size.width,height:size.height},source:'pip'};}const start=computeAppChannelZoomStart(activeOrigin,cardSize,windowHeight);const pipCornerRadius=Math.min(64,radiusLg/Math.max(0.2,start.scale));const topRadius=interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,0],Extrapolation.CLAMP);const bottomRadius=interpolate(progress,[0,0.8,1],[pipCornerRadius,radiusXl,radiusXl],Extrapolation.CLAMP);return{start:start,topRadius:topRadius,bottomRadius:bottomRadius};})" }, conjureAppPictureInPictureLayout.getPictureInPictureBounds, conjureAppPictureInPictureLayout.getStackedPosition, computeAppChannelZoomStart, _mod1662.interpolate, _mod1662.Extrapolation];
let c0;
let c1;
let c2;
let c3;
let c4;
[tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items2;
function resolveCardZoomFrame(arg0) {
  let cardSize;
  let items;
  let items1;
  let origin;
  let pipMeta;
  let pipSpecs;
  let progress;
  let radiusXl;
  let size1;
  let windowHeight;
  ({ progress, origin, pipMeta, pipSpecs, windowHeight, radiusXl } = arg0);
  let tmp3 = origin;
  ({ cardSize, radiusLg } = arg0);
  if (null == origin) {
    tmp3 = origin;
    if (null != pipMeta) {
      size = { width: null, height: null };
      ({ width: obj2.width, height: obj2.height } = pipMeta);
      const obj4 = { windowWidth: tmp, windowHeight, safeArea: tmp2, size, topAvoidance: null, bottomAvoidance: null };
      ({ top: obj3.topAvoidance, bottom: obj3.bottomAvoidance } = pipSpecs);
      const obj7 = { rect: size1, source: "pip" };
      size1 = { x: null, y: null, width: null, height: null };
      ({ x: obj5.x, y: obj5.y } = _undefined2(pipMeta.stackOffset, _undefined(obj4)));
      ({ width: obj5.width, height: obj5.height } = size);
      tmp3 = obj7;
      _undefined2(pipMeta.stackOffset, _undefined(obj4));
    }
  }
  const tmp4 = _undefined3(tmp3, cardSize, windowHeight);
  const bound = Math.min(64, radiusLg / Math.max(0.2, tmp4.scale));
  const obj = { start: tmp4, topRadius: _undefined4(progress, [0, 0.8, 1], items, _undefined5.CLAMP), bottomRadius: _undefined4(progress, [0, 0.8, 1], items1, _undefined5.CLAMP) };
  items = [bound, radiusXl, 0];
  items1 = [bound, radiusXl, radiusXl];
  return obj;
}
let items3 = [tmp11, tmp12, tmp13, tmp14, tmp15];
resolveCardZoomFrame.__closure = items3;
resolveCardZoomFrame.__workletHash = 17441811778547;
resolveCardZoomFrame.__initData = tmp10;
let obj = { progress: ReanimatedHelperTypes.createFakeSharedValue(1), enabled: false };
function setAppChannelTransitionOrigin(id, size) {
  let isFiniteResult = null != size;
  if (isFiniteResult) {
    const _Number = Number;
    isFiniteResult = Number.isFinite(size.x);
  }
  if (isFiniteResult) {
    const _Number2 = Number;
    isFiniteResult = Number.isFinite(size.y);
  }
  if (isFiniteResult) {
    const _Number3 = Number;
    isFiniteResult = Number.isFinite(size.width);
  }
  if (isFiniteResult) {
    const _Number4 = Number;
    isFiniteResult = Number.isFinite(size.height);
  }
  if (isFiniteResult) {
    isFiniteResult = size.width > 0;
  }
  if (isFiniteResult) {
    isFiniteResult = size.height > 0;
  }
  if (isFiniteResult) {
    const obj = { rect: size, source: "pip" };
    const result = map.set(id, obj);
    notifyOriginListeners(id, obj);
  }
}
function getAppChannelTransitionOriginEntry(arg0) {
  let value = map.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
const redux = react.createContext(obj);
let closure_18 = { code: "(function AppChannelTransitionTsx3(){let[zoomEnabled,progress]=this.__closure;return zoomEnabled?progress.get():1;})" };
let closure_19 = { code: "(function AppChannelTransitionTsx4(current,previous){let[hasSettledOpenShared,scheduleOnRN,clearAppChannelTransitionOrigin,channelId]=this.__closure;if(current>=0.99){if(!hasSettledOpenShared.get()){hasSettledOpenShared.set(true);scheduleOnRN(clearAppChannelTransitionOrigin,channelId);}}else if(previous!=null&&previous>0&&current<=0){hasSettledOpenShared.set(false);scheduleOnRN(clearAppChannelTransitionOrigin,channelId);}})" };
let closure_20 = { code: "(function AppChannelTransitionTsx5(){let[zoomEnabled,interpolate,progress,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}return{opacity:interpolate(progress.get(),[0,0.75,1],[0,0.52,1],workletClamp)};})" };
let closure_21 = { code: "(function AppChannelTransitionTsx6(){let[zoomEnabled,workletRadiusXl,progress,resolveCardZoomFrame,hasSettledOpenShared,originShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1,borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl,borderBottomRightRadius:workletRadiusXl,transform:[{translateX:0},{translateY:0},{scaleX:1},{scaleY:1}]};}const p=Math.max(0,Math.min(1,progress.get()));const{start:start,topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:hasSettledOpenShared.get()?null:originShared.get(),pipMeta:pipLayoutMetaShared.get(),pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const invP=1-p;return{opacity:start.isPip?1:interpolate(p,[0.04,0.26],[0,1],workletClamp),borderTopLeftRadius:topRadius,borderTopRightRadius:topRadius,borderBottomLeftRadius:bottomRadius,borderBottomRightRadius:bottomRadius,transform:[{translateX:start.translateX*invP},{translateY:start.translateY*invP},{scaleX:start.scale+(1-start.scale)*p},{scaleY:start.scaleY+(1-start.scaleY)*p}]};})" };
let closure_22 = { code: "(function AppChannelTransitionTsx7(){let[zoomEnabled,workletRadiusXl,FULL_BLEED_BORDER_WIDTH,progress,resolveCardZoomFrame,hasSettledOpenShared,originShared,pipLayoutMetaShared,pipAvoidance,cardSizeShared,windowWidth,windowHeight,safeArea,workletRadiusLg]=this.__closure;if(!zoomEnabled){return{borderTopLeftRadius:0,borderTopRightRadius:0,borderBottomLeftRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH,borderBottomRightRadius:workletRadiusXl-FULL_BLEED_BORDER_WIDTH};}const p=Math.max(0,Math.min(1,progress.get()));const{topRadius:topRadius,bottomRadius:bottomRadius}=resolveCardZoomFrame({progress:p,origin:hasSettledOpenShared.get()?null:originShared.get(),pipMeta:pipLayoutMetaShared.get(),pipSpecs:pipAvoidance.get(),cardSize:cardSizeShared.get(),windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,radiusXl:workletRadiusXl,radiusLg:workletRadiusLg});const innerTopRadius=Math.max(0,topRadius-FULL_BLEED_BORDER_WIDTH);const innerBottomRadius=Math.max(0,bottomRadius-FULL_BLEED_BORDER_WIDTH);return{borderTopLeftRadius:innerTopRadius,borderTopRightRadius:innerTopRadius,borderBottomLeftRadius:innerBottomRadius,borderBottomRightRadius:innerBottomRadius};})" };
let closure_23 = { code: "(function AppChannelTransitionTsx8(){let[zoomEnabled,progress,interpolate,workletClamp,BOTTOM_BAR_TRANSLATE_Y]=this.__closure;if(!zoomEnabled){return{opacity:1,transform:[{translateY:0}]};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.45,1],[0,1],workletClamp),transform:[{translateY:interpolate(p,[0.45,1],[BOTTOM_BAR_TRANSLATE_Y,0],workletClamp)}]};})" };
let closure_24 = { code: "(function AppChannelTransitionTsx9(){let[zoomEnabled,progress,interpolate,workletClamp]=this.__closure;if(!zoomEnabled){return{opacity:1};}const p=Math.max(0,Math.min(1,progress.get()));return{opacity:interpolate(p,[0.6,1],[0,1],workletClamp)};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelTransition.tsx");

export const APP_CHANNEL_ZOOM_OPEN_CONFIG = { mass: 1, stiffness: 340, damping: 34, overshootClamping: true, energyThreshold: 0.0001 };
export const APP_CHANNEL_ZOOM_CLOSE_CONFIG = { mass: 1, stiffness: 420, damping: 38, overshootClamping: true, energyThreshold: 0.0001 };
export { setAppChannelTransitionOrigin };
export function captureAppChannelPipOrigin(id) {
  const value = map2.get(id);
  let tmp2 = null;
  if (null != value) {
    size = value();
    let isFiniteResult = null != size;
    if (isFiniteResult) {
      const _Number = Number;
      isFiniteResult = Number.isFinite(size.x);
    }
    if (isFiniteResult) {
      const _Number2 = Number;
      isFiniteResult = Number.isFinite(size.y);
    }
    if (isFiniteResult) {
      const _Number3 = Number;
      isFiniteResult = Number.isFinite(size.width);
    }
    if (isFiniteResult) {
      const _Number4 = Number;
      isFiniteResult = Number.isFinite(size.height);
    }
    if (isFiniteResult) {
      isFiniteResult = size.width > 0;
    }
    if (isFiniteResult) {
      isFiniteResult = size.height > 0;
    }
    let tmp8 = null;
    if (isFiniteResult) {
      tmp8 = size;
    }
    tmp2 = tmp8;
  }
  let flag = null != tmp2;
  if (flag) {
    let isFiniteResult1 = null != tmp2;
    if (isFiniteResult1) {
      const _Number5 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.x);
    }
    if (isFiniteResult1) {
      const _Number6 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.y);
    }
    if (isFiniteResult1) {
      const _Number7 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.width);
    }
    if (isFiniteResult1) {
      const _Number8 = Number;
      isFiniteResult1 = Number.isFinite(tmp2.height);
    }
    if (isFiniteResult1) {
      isFiniteResult1 = tmp2.width > 0;
    }
    if (isFiniteResult1) {
      isFiniteResult1 = tmp2.height > 0;
    }
    flag = true;
    if (isFiniteResult1) {
      const obj = { rect: tmp2, source: "pip" };
      const result = map.set(id, obj);
      notifyOriginListeners(id, obj);
      flag = true;
    }
  }
  return flag;
}
export { getAppChannelTransitionOriginEntry };
export function clearAllAppChannelTransitionOrigins() {
  const arr = Array.from(map.keys());
  map.clear();
  map2.clear();
  const tmp4 = arr[Symbol.iterator]();
  while (tmp4 !== undefined) {
    let tmp7 = notifyOriginListeners(tmp5, null);
    continue;
  }
}
export function registerAppChannelPipRect(arg0, getLiveRect) {
  const result = map2.set(arg0, getLiveRect);
}
export function unregisterAppChannelPipRect(arg0, getLiveRect) {
  const tmp = null != getLiveRect && map2.get(arg0) !== getLiveRect;
  if (!tmp) {
    map2.delete(arg0);
  }
}
export function useIsAppChannelPipZoom(channelId, showCreateThread) {
  let isDMAppChannelOpen;
  let stateFromStores;
  _require = channelId;
  importDefault = showCreateThread;
  const needSubscriptionToAccess = require("useChannelRoleSubscriptionStatus")(channelId).needSubscriptionToAccess;
  let obj = require("conjureDMAppChannel");
  isDMAppChannelOpen = obj.useIsDMAppChannelOpen(channelId);
  const items = [channelId];
  let syncExternalStore = stateFromStores.useSyncExternalStore(stateFromStores.useCallback(function(arg0) {
    let fn;
    if (null != closure_0) {
      closure_0 = tmp;
      let closure_1 = arg0;
      let value = map1.get(tmp);
      const obj = map1;
      if (null == value) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        const result = obj.set(tmp, set);
        value = set;
      }
      value.add(arg0);
      fn = () => {
        const value = closure_2_11.get(closure_0);
        const obj = closure_2_11;
        const tmp = closure_0;
        if (null != value) {
          value.delete(fn);
          if (0 === value.size) {
            obj.delete(tmp);
          }
        }
      };
    } else {
      fn = () => {

      };
    }
    return fn;
  }, items), () => {
    const hasItem = null != channelId && map.has(tmp);
    return hasItem;
  }, () => false);
  let obj2 = require("get initialized");
  const items1 = [ChannelStore];
  const items2 = [channelId, showCreateThread, isDMAppChannelOpen];
  stateFromStores = obj2.useStateFromStores(items1, () => {
    if (null != channelId) {
      if (true !== showCreateThread) {
        const channel = ChannelStore.getChannel(tmp);
        let tmp5 = null != channel;
        if (tmp5) {
          let tmp7 = channel.type === ChannelTypes.GUILD_APP;
          if (!tmp7) {
            tmp7 = channel.type === tmp6.DM && isDMAppChannelOpen;
          }
          tmp5 = tmp7;
        }
        return tmp5;
      }
    }
    return false;
  }, items2);
  let tmp4 = require("get initialized");
  const useStateFromStores = tmp4.useStateFromStores;
  const items3 = [stateFromStores, channelId];
  if (stateFromStores) {
    if (!syncExternalStore) {
      syncExternalStore = useStateFromStores(require("conjureAppPictureInPictureFrames").FLOATING_APP_STORES, () => {
        function hasFloatableAppFrameForChannel(arg0) {
          allFrames = allFrames.getAllFrames();
          for (const item10009 of allFrames) {
            let tmp2 = item10009;
            let tmp4 = isDMAppChannelOpen;
            if (showCreateThread(isDMAppChannelOpen[6])(item10009.surface) === arg0) {
              let obj2 = channelId(tmp4[7]);
              if (obj2.canFloat(tmp2)) {
                obj.return();
                let flag = true;
                return true;
              }
            }
            continue;
          }
          return false;
        }
        let tmp = !stateFromStores;
        if (stateFromStores) {
          let tmp2 = channelId;
          let tmp3 = null;
          tmp = null == channelId;
        }
        let tmp4 = !tmp;
        if (tmp4) {
          let tmp5 = channelId;
          tmp4 = hasFloatableAppFrameForChannel(channelId);
        }
        return tmp4;
      }, items3);
    }
    stateFromStores = syncExternalStore;
  }
  if (stateFromStores) {
    stateFromStores = !needSubscriptionToAccess;
  }
  return stateFromStores;
}
export { computeAppChannelZoomStart };
export function AppChannelTransitionProvider(children) {
  const progress = children.progress;
  const enabled = children.enabled;
  const items = [progress, enabled];
  return <redux.Provider value={react.useMemo(() => ({ progress, enabled }), items)}>{arg0.children}</redux.Provider>;
}
export function useAppChannelZoomTransitionStyles(id, arg1, frame) {
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp70;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp81;
  let tmp82;
  let tmp83;
  let tmp84;
  let tmp85;
  let width;
  _require = id;
  let enabled = arg1;
  importDefault = frame;
  let obj = width;
  const context = width.useContext(closure_16);
  const progress = context.progress;
  if (arg1) {
    enabled = context.enabled;
  }
  const tmp2 = importDefault;
  let tmp3 = enabled;
  size = require("useWindowDimensions")();
  width = size.width;
  const height = size.height;
  const tmp4 = require("useSafeAreaInsets")();
  const tmp5 = require("usePIPAvoidanceSpecs")(tmp4);
  let tmp6 = _require;
  let obj2 = require("get initialized");
  let items = [enabled, frame, width];
  const stateFromStores = obj2.useStateFromStores(require("conjureAppPictureInPictureFrames").FLOATING_APP_STORES, function() {
    let num4;
    let tmp = enabled;
    if (tmp) {
      if (null != set) {
        frame = height.getFrame(tmp2.id);
        const obj6 = height;
        if (frame == null) {
          frame = tmp2;
        }
        let obj = id(enabled[7]);
        if (obj.canFloat(frame)) {
          const tmp8 = sharedValue1(frame);
          const tmp5Result = id(enabled[11]);
          const pictureInPictureSize = tmp5Result.getPictureInPictureSize(width, sharedValue3(tmp8));
          const tmp5Result3 = id(enabled[7]);
          const conjureAppPictureInPictureFrameIds = tmp5Result3.getConjureAppPictureInPictureFrameIds();
          const found = conjureAppPictureInPictureFrameIds.filter((item) => item !== set.id);
          const _Set = Set;
          const _Math = Math;
          const self = this;
          const self2 = this;
          set = new Set(found.slice(Math.max(0, found.length - (tmp5(tmp6[7]).MAX_FLOATING_APPS - 1))));
          const allFrames = obj6.getAllFrames();
          const mapped = allFrames.map((id) => id.id);
          const found1 = mapped.filter((item) => {
            const hasItem = item === set.id || set.has(item);
            return hasItem;
          });
          const index = found1.indexOf(tmp2.id);
          if (-1 === index) {
            return null;
          } else {
            const mapped1 = found1.map((item) => {
              const tmp = metroImportDefault;
              if (item !== set.id) {
                frame = FramesStore.getFrame(item);
              }
              const tmpResult = tmp(frame);
              const obj = conjureAppPictureInPictureLayout;
              return obj.getPictureInPictureSize(width, metroImportAll(tmpResult)).height;
            });
            size = { width: null, height: null, stackOffset: num4 };
            ({ width: obj5.width, height: obj5.height } = pictureInPictureSize);
            const tmp5Result4 = id(enabled[11]);
            num4 = tmp5Result4.getStackOffsets(mapped1)[index];
            if (num4 == null) {
              num4 = 0;
            }
            return size;
          }
        } else {
          return null;
        }
      }
    }
    return null;
  }, items, arePipLayoutMetasEqual);
  let tmp8 = require("module_1662");
  let tmp9 = null;
  const useSharedValue = tmp8.useSharedValue;
  if (enabled) {
    let value = map.get(id);
    if (value == null) {
      value = null;
    }
    tmp9 = value;
  }
  const sharedValue = useSharedValue(tmp9);
  let tmp6Result = tmp6(tmp3[12]);
  const sharedValue1 = tmp6Result.useSharedValue(stateFromStores);
  const tmp6Result9 = tmp6(tmp3[12]);
  const sharedValue2 = tmp6Result9.useSharedValue(progress.get() >= 0.99);
  const tmp6Result10 = tmp6(tmp3[12]);
  const size1 = { width: Math.max(1, width), height: Math.max(1, height - 84) };
  const sharedValue3 = tmp6Result10.useSharedValue(size1);
  let items1 = [id, enabled, sharedValue];
  const effect = obj.useEffect(function() {
    let tmp = enabled;
    if (tmp) {
      set = sharedValue.set;
      let value = map.get(closure_0);
      if (value == null) {
        value = null;
      }
      let result = set(value);
      const fn = (arg0) => {
        const result = sharedValue.set(arg0);
      };
      closure_0 = tmp3;
      let obj = map1;
      let value2 = map1.get(tmp3);
      if (null == value2) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        const set1 = new Set();
        const result1 = obj.set(tmp3, set1);
        value2 = set1;
      }
      value2.add(fn);
      return () => {
        const value = closure_2_11.get(closure_0);
        const obj = closure_2_11;
        const tmp = closure_0;
        if (null != value) {
          value.delete(fn);
          if (0 === value.size) {
            obj.delete(tmp);
          }
        }
      };
    }
  }, items1);
  let items2 = [stateFromStores, sharedValue1];
  const effect1 = obj.useEffect(() => {
    const result = sharedValue1.set(stateFromStores);
  }, items2);
  const items3 = [width, height, sharedValue3];
  const effect2 = obj.useEffect(() => {
    size = { width: Math.max(1, width), height: Math.max(1, height - 84) };
    const result = sharedValue3.set(size);
  }, items3);
  const items4 = [closure_18, enabled, progress];
  let c0;
  let c1;
  [tmp20, tmp21, tmp22] = items4;
  const tmp6Result11 = tmp6(tmp3[12]);
  class AppChannelTransitionTsx3 {
    constructor() {
      let num = 1;
      if (c0) {
        num = _undefined.get();
      }
      return num;
    }
  }
  const items5 = [tmp21, tmp22];
  AppChannelTransitionTsx3.__closure = items5;
  AppChannelTransitionTsx3.__workletHash = 16843403146934;
  AppChannelTransitionTsx3.__initData = tmp20;
  const items6 = [closure_19, sharedValue2, , , ];
  const useAnimatedReaction = tmp6Result11.useAnimatedReaction;
  items6[2] = tmp6(tmp3[17]).scheduleOnRN;
  items6[3] = clearAppChannelTransitionOrigin;
  items6[4] = id;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  [tmp23, tmp24, tmp25, tmp26, tmp27] = items6;
  class AppChannelTransitionTsx4 {
    constructor(arg0, arg1) {
      if (arg0 >= 0.99) {
        const obj = _undefined;
        if (!_undefined.get()) {
          const result = obj.set(true);
          _undefined2(c2, c3);
        }
      } else {
        const tmp3 = null != arg1 && arg1 > 0 && arg0 <= 0;
        if (tmp3) {
          const result1 = _undefined.set(false);
          _undefined2(c2, c3);
        }
      }
    }
  }
  const items7 = [tmp24, tmp25, tmp26, tmp27];
  AppChannelTransitionTsx4.__closure = items7;
  AppChannelTransitionTsx4.__workletHash = 8906720142414;
  AppChannelTransitionTsx4.__initData = tmp23;
  const animatedReaction = useAnimatedReaction(AppChannelTransitionTsx3, AppChannelTransitionTsx4);
  const items8 = [sharedValue3];
  const callback = obj.useCallback((nativeEvent) => {
    ({ width, height } = nativeEvent.nativeEvent.layout);
    const tmp = width > 0 && height > 0;
    if (tmp) {
      size = { width, height };
      const result = sharedValue3.set(size);
    }
  }, items8);
  const CLAMP = tmp6(tmp3[12]).Extrapolation.CLAMP;
  const xl = tmp2(tmp3[18]).radii.xl;
  const lg = tmp2(tmp3[18]).radii.lg;
  const items9 = [closure_20, enabled, , , ];
  const useAnimatedStyle = tmp6(tmp3[12]).useAnimatedStyle;
  tmp6(tmp3[12]);
  items9[2] = tmp6(tmp3[12]).interpolate;
  items9[3] = progress;
  items9[4] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items9;
  class AppChannelTransitionTsx5 {
    constructor() {
      let obj;
      const tmp = c0;
      if (tmp) {
        obj = { opacity: _undefined(_undefined2.get(), [0, 0.75, 1], [0, 0.52, 1], c3) };
        const obj2 = { opacity: _undefined(_undefined2.get(), [0, 0.75, 1], [0, 0.52, 1], c3) };
      } else {
        obj = { opacity: 1 };
      }
      return obj;
    }
  }
  const items10 = [tmp32, tmp33, tmp34, tmp35];
  AppChannelTransitionTsx5.__closure = items10;
  AppChannelTransitionTsx5.__workletHash = 7458362179685;
  AppChannelTransitionTsx5.__initData = tmp31;
  const animatedStyle = useAnimatedStyle(AppChannelTransitionTsx5);
  const items11 = [closure_21, enabled, xl, progress, resolveCardZoomFrame, sharedValue2, sharedValue, sharedValue1, tmp5, sharedValue3, width, height, tmp4, lg, , ];
  const useAnimatedStyle2 = tmp6(tmp3[12]).useAnimatedStyle;
  tmp6(tmp3[12]);
  items11[14] = tmp6(tmp3[12]).interpolate;
  items11[15] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  let c14;
  [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54] = items11;
  const tmp38 = resolveCardZoomFrame;
  class AppChannelTransitionTsx6 {
    constructor() {
      let bottomRadius;
      let items;
      let items1;
      let start;
      let topRadius;
      let value;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(0, Math.min(1, _undefined2.get()));
        const obj2 = { progress: bound, origin: value, pipMeta: _undefined5.get(), pipSpecs: _undefined6.get(), cardSize: _undefined7.get(), windowWidth, windowHeight, safeArea, radiusXl: _undefined, radiusLg };
        value = null;
        if (!_undefined3.get()) {
          value = _undefined4.get();
        }
        ({ start, topRadius, bottomRadius } = _undefined(obj2));
        const diff = 1 - bound;
        let num3 = 1;
        _undefined(obj2);
        if (!start.isPip) {
          num3 = _undefined8(bound, [0.04, 0.26], [0, 1], c14);
        }
        const obj3 = { opacity: num3, borderTopLeftRadius: topRadius, borderTopRightRadius: topRadius, borderBottomLeftRadius: bottomRadius, borderBottomRightRadius: bottomRadius, transform: items };
        items = [{ translateX: start.translateX * diff }, , , ];
        const obj4 = { translateX: start.translateX * diff };
        const obj5 = { translateY: start.translateY * diff };
        items[1] = obj5;
        const obj6 = { scaleX: start.scale + (1 - start.scale) * bound };
        items[2] = obj6;
        const obj7 = { scaleY: start.scaleY + (1 - start.scaleY) * bound };
        items[3] = obj7;
        return obj3;
      } else {
        const obj = { opacity: 1, borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: _undefined, borderBottomRightRadius: _undefined, transform: items1 };
        items1 = [{ translateX: 0 }, { translateY: 0 }, { scaleX: 1 }, { scaleY: 1 }];
        return obj;
      }
    }
  }
  const items12 = [tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54];
  AppChannelTransitionTsx6.__closure = items12;
  AppChannelTransitionTsx6.__workletHash = 16441996887236;
  AppChannelTransitionTsx6.__initData = tmp39;
  const animatedStyle2 = useAnimatedStyle2(AppChannelTransitionTsx6);
  const items13 = [closure_22, enabled, xl, 1, progress, tmp38, sharedValue2, sharedValue, sharedValue1, tmp5, sharedValue3, width, height, tmp4, lg];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70] = items13;
  const tmp6Result14 = tmp6(tmp3[12]);
  class AppChannelTransitionTsx7 {
    constructor() {
      let value;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const obj2 = { progress: Math.max(0, Math.min(1, _undefined.get())), origin: value, pipMeta: _undefined4.get(), pipSpecs: _undefined5.get(), cardSize: _undefined6.get(), windowWidth, windowHeight, safeArea, radiusXl, radiusLg };
        value = null;
        const tmp6 = c4;
        if (!_undefined2.get()) {
          value = _undefined3.get();
        }
        const tmp6Result = tmp6(obj2);
        const _Math3 = Math;
        const bottomRadius = tmp6Result.bottomRadius;
        const bound = Math.max(0, tmp6Result.topRadius - c2);
        const _Math4 = Math;
        const bound1 = Math.max(0, bottomRadius - c2);
        return { borderTopLeftRadius: bound, borderTopRightRadius: bound, borderBottomLeftRadius: bound1, borderBottomRightRadius: bound1 };
      } else {
        return { borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: radiusXl - c2, borderBottomRightRadius: radiusXl - c2 };
      }
    }
  }
  const items14 = [tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70];
  AppChannelTransitionTsx7.__closure = items14;
  AppChannelTransitionTsx7.__workletHash = 11184987003704;
  AppChannelTransitionTsx7.__initData = tmp56;
  const animatedStyle1 = tmp6Result14.useAnimatedStyle(AppChannelTransitionTsx7);
  const items15 = [closure_23, enabled, progress, , , ];
  const useAnimatedStyle3 = tmp6(tmp3[12]).useAnimatedStyle;
  tmp6(tmp3[12]);
  items15[3] = tmp6(tmp3[12]).interpolate;
  items15[4] = CLAMP;
  items15[5] = 8;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp73, tmp74, tmp75, tmp76, tmp77, tmp78] = items15;
  class AppChannelTransitionTsx8 {
    constructor() {
      let items;
      let items1;
      let items2;
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const bound = Math.max(0, Math.min(1, _undefined.get()));
        const obj2 = { opacity: _undefined2(bound, [0.45, 1], [0, 1], c3), transform: items1 };
        const obj3 = { translateY: _undefined2(bound, [0.45, 1], items, c3) };
        items = [c4, 0];
        items1 = [obj3];
        return obj2;
      } else {
        const obj = { opacity: 1, transform: items2 };
        items2 = [{ translateY: 0 }];
        return obj;
      }
    }
  }
  const items16 = [tmp74, tmp75, tmp76, tmp77, tmp78];
  AppChannelTransitionTsx8.__closure = items16;
  AppChannelTransitionTsx8.__workletHash = 1535220976585;
  AppChannelTransitionTsx8.__initData = tmp73;
  const animatedStyle3 = useAnimatedStyle3(AppChannelTransitionTsx8);
  const items17 = [closure_24, enabled, progress, , ];
  const useAnimatedStyle4 = tmp6(tmp3[12]).useAnimatedStyle;
  tmp6(tmp3[12]);
  items17[3] = tmp6(tmp3[12]).interpolate;
  items17[4] = CLAMP;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp81, tmp82, tmp83, tmp84, tmp85] = items17;
  class AppChannelTransitionTsx9 {
    constructor() {
      const tmp = c0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        const obj = { opacity: _undefined2(Math.max(0, Math.min(1, _undefined.get())), [0.6, 1], [0, 1], c3) };
        return obj;
      } else {
        return { opacity: 1 };
      }
    }
  }
  const items18 = [tmp82, tmp83, tmp84, tmp85];
  AppChannelTransitionTsx9.__closure = items18;
  AppChannelTransitionTsx9.__workletHash = 451949630856;
  AppChannelTransitionTsx9.__initData = tmp81;
  let obj3 = { zoomEnabled: enabled, onCardLayout: callback, backdropStyle: animatedStyle, cardStyle: animatedStyle2, viewportStyle: animatedStyle1, bottomBarStyle: animatedStyle3, toastsStyle: useAnimatedStyle4(AppChannelTransitionTsx9) };
  return obj3;
}
