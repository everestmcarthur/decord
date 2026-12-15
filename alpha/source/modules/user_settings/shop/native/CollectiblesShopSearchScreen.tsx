// Module ID: 18200
// Function ID: 18201
// Name: CollectiblesShopSearchScreen
// Dependencies: [19, 21, 1506, 7428, 18185, 1507, 18201, 2]
// Exports: default

// Module 18200 (CollectiblesShopSearchScreen)
import Fragment from "Fragment" /* 21 */;
import Link from "Link" /* 1507 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/shop/native/CollectiblesShopSearchScreen.tsx");

export default function _default() {
  let isMobileShopSearchEnabled;
  let nativeStackNavigation;
  let tmp = isMobileShopSearchEnabled;
  const obj = nativeStackNavigation(isMobileShopSearchEnabled[2]);
  nativeStackNavigation = obj.useNativeStackNavigation();
  let obj2 = nativeStackNavigation(isMobileShopSearchEnabled[3]);
  const settingNavigationRoute = obj2.useSettingNavigationRoute();
  const obj3 = nativeStackNavigation(isMobileShopSearchEnabled[4]);
  isMobileShopSearchEnabled = obj3.useIsMobileShopSearchEnabled("collectibles_shop_search_screen", { autoTrackExposure: false });
  const items = [isMobileShopSearchEnabled, nativeStackNavigation, settingNavigationRoute.key];
  const effect = react.useEffect(() => {
    let key;
    const tmp = isMobileShopSearchEnabled;
    if (!tmp) {
      const state = nativeStackNavigation.getState();
      const routes = state.routes;
      const found = routes.filter((key) => key.key !== key.key);
      if (found.length !== state.routes.length) {
        if (0 !== found.length) {
          const dispatch = obj.dispatch;
          const CommonActions = Link.CommonActions;
          const reset = CommonActions.reset;
          const obj2 = { routes: found, index: found.length - 1 };
          const merged = Object.assign(state);
          dispatch(reset(obj2));
        } else {
          nativeStackNavigation.goBack();
        }
      }
    }
  }, items);
  const items1 = [nativeStackNavigation];
  const layoutEffect = react.useLayoutEffect(() => {
    nativeStackNavigation.setOptions({ headerShown: false });
  }, items1);
  let tmp7 = null;
  if (isMobileShopSearchEnabled) {
    tmp7 = jsx(settingNavigationRoute(tmp[6]), {});
  }
  return tmp7;
};
