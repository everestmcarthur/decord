// Module ID: 5689
// Function ID: 5690
// Name: enableScreens
// Dependencies: [5690, 5691, 5705, 5706, 5715, 5720, 5722, 5724, 5728, 5737, 5735, 5731, 5713, 5696, 5739]

// Module 5689 (enableScreens)
import TabsHost from "TabsHost" /* 5691 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5696 */;
import react_native from "react-native" /* 5705 */;
import InnerScreen from "InnerScreen" /* 5706 */;
import react_native2 from "react-native" /* 5713 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5715 */;
import SearchBarDefault from "SearchBar" /* 5720 */;
import ScreenContainerDefault from "ScreenContainer" /* 5722 */;
import ScreenStackDefault from "ScreenStack" /* 5724 */;
import _modDef5728 from "module_5728" /* 5728 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5731 */;
import ScreenFooterDefault from "ScreenFooter" /* 5735 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5737 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5739 */;
import react_native3 from "react-native" /* 5690 */;

const InnerScreenDefault = InnerScreen;

for (const key10015 in TabsHost) {
  exports[key10015] = TabsHost[key10015];
  continue;
}
const InnerScreen_export = InnerScreen.InnerScreen;
const ScreenStackHeaderSubview_export = ScreenStackHeaderSubview.ScreenStackHeaderSubview;

export const enableScreens = react_native.enableScreens;
export const enableFreeze = react_native.enableFreeze;
export const screensEnabled = react_native.screensEnabled;
export const freezeEnabled = react_native.freezeEnabled;
export const Screen = InnerScreenDefault;
export { InnerScreen_export as InnerScreen };
export const ScreenContext = InnerScreen.ScreenContext;
export const ScreenStackHeaderConfig = ScreenStackHeaderSubview.ScreenStackHeaderConfig;
export { ScreenStackHeaderSubview_export as ScreenStackHeaderSubview };
export const ScreenStackHeaderLeftView = ScreenStackHeaderSubview.ScreenStackHeaderLeftView;
export const ScreenStackHeaderCenterView = ScreenStackHeaderSubview.ScreenStackHeaderCenterView;
export const ScreenStackHeaderRightView = ScreenStackHeaderSubview.ScreenStackHeaderRightView;
export const ScreenStackHeaderBackButtonImage = ScreenStackHeaderSubview.ScreenStackHeaderBackButtonImage;
export const ScreenStackHeaderSearchBarView = ScreenStackHeaderSubview.ScreenStackHeaderSearchBarView;
export const SearchBar = SearchBarDefault;
export const ScreenContainer = ScreenContainerDefault;
export const ScreenStack = ScreenStackDefault;
export const ScreenStackItem = _modDef5728;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
