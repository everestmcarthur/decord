// Module ID: 5754
// Function ID: 5755
// Name: enableScreens
// Dependencies: [5755, 5756, 5770, 5771, 5780, 5785, 5787, 5789, 5793, 5802, 5800, 5796, 5778, 5761, 5804]

// Module 5754 (enableScreens)
import TabsHost from "TabsHost" /* 5756 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5761 */;
import react_native from "react-native" /* 5770 */;
import InnerScreen from "InnerScreen" /* 5771 */;
import react_native2 from "react-native" /* 5778 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5780 */;
import SearchBarDefault from "SearchBar" /* 5785 */;
import ScreenContainerDefault from "ScreenContainer" /* 5787 */;
import ScreenStackDefault from "ScreenStack" /* 5789 */;
import _modDef5793 from "module_5793" /* 5793 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5796 */;
import ScreenFooterDefault from "ScreenFooter" /* 5800 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5802 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5804 */;
import react_native3 from "react-native" /* 5755 */;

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
export const ScreenStackItem = _modDef5793;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
