// Module ID: 12304
// Function ID: 12305
// Name: MainTabsNavigatorPanelContext
// Dependencies: [19, 7190, 7610, 2]
// Exports: isClosedPanelSwipeTouchStart

// Module 12304 (MainTabsNavigatorPanelContext)
import LegacyBaseButton from "LegacyBaseButton" /* 7190 */;
import react from "react" /* 19 */;
import "ReanimatedHelperTypes";
import ReanimatedHelperTypes_mod from "ReanimatedHelperTypes" /* 7610 */;
import size from "module_2" /* 2 */;

let Gesture;
let ReanimatedHelperTypes;
let tmp2;
let tmp3;
const items = [{ code: "(function isClosedPanelSwipeTouchStart_MainTabsNavigatorPanelContextTsx1(x,y,width,closedFullSwipeZone){let[EDGE_SWIPE_WIDTH]=this.__closure;if(closedFullSwipeZone!=null&&y>=closedFullSwipeZone.minY&&y<=closedFullSwipeZone.maxY){return true;}return width>0&&x>=width-EDGE_SWIPE_WIDTH;})" }, 24];
let c0;
[tmp2, tmp3] = items;
function isClosedPanelSwipeTouchStart(arg0, arg1, arg2, minY) {
  let tmp = null != minY && arg1 >= minY.minY && arg1 <= minY.maxY;
  if (!tmp) {
    tmp = arg2 > 0 && arg0 >= arg2 - c0;
    const tmp3 = arg2 > 0 && arg0 >= arg2 - c0;
  }
  return tmp;
}
const items1 = [tmp3];
isClosedPanelSwipeTouchStart.__closure = items1;
isClosedPanelSwipeTouchStart.__workletHash = 770727324026;
isClosedPanelSwipeTouchStart.__initData = tmp2;
const obj = { gesture: Gesture.Pan(), disallowGesture: ReanimatedHelperTypes.createFakeSharedValue(false), edgeSwipeOnly: ReanimatedHelperTypes.createFakeSharedValue(false), fullSwipeZoneY: ReanimatedHelperTypes.createFakeSharedValue(null), translateX: ReanimatedHelperTypes.createFakeSharedValue(0), isInMainTabs: false, isNavigatorPanelsBesideChannelList: false };
Gesture = LegacyBaseButton.Gesture;
ReanimatedHelperTypes = ReanimatedHelperTypes_mod;
const context = react.createContext(obj);
const context1 = react.createContext(undefined);
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/panels/MainTabsNavigatorPanelContext.tsx");

export default context;
export const EDGE_SWIPE_WIDTH = 24;
export { isClosedPanelSwipeTouchStart };
export const MainTabsChannelScreenStackContext = context1;
