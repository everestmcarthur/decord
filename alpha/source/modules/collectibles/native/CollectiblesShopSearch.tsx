// Module ID: 18201
// Function ID: 18202
// Name: CollectiblesShopSearch
// Dependencies: [19, 17, 21, 5307, 575, 1506, 14192, 18202, 8172, 1113, 6953, 18206, 2]
// Exports: default

// Module 18201 (CollectiblesShopSearch)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import useNavigation from "useNavigation" /* 1506 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 6953 */;
import IconButton2 from "IconButton" /* 8172 */;
import useYouBarSettingsSafeArea from "useYouBarSettingsSafeArea" /* 14192 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18202 */;
import CollectiblesShopSearchResultsDefault from "CollectiblesShopSearchResults" /* 18206 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 });
  return obj;
});
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default() {
  let IconButton;
  let intl;
  let items1;
  let obj6;
  const obj = useNavigation;
  const stackNavigation = obj.useStackNavigation();
  const obj2 = useYouBarSettingsSafeArea;
  const tmp2 = closure_7(obj2.useYouBarSettingsCustomHeaderPaddingTop());
  const obj3 = useCollectiblesShopSearchRequests;
  const collectiblesShopSearchRequests = obj3.useCollectiblesShopSearchRequests();
  const items = [stackNavigation];
  const obj4 = { style: tmp2.container, children: items1 };
  const obj5 = { style: tmp2.topRow, children: hasOwnProperty(IconButton, obj6) };
  const callback = react.useCallback(() => {
    stackNavigation.goBack();
  }, items);
  obj6 = { variant: "tertiary", size: "md", accessibilityLabel: intl.string(intl2.t["13/7kX"]), icon: hasOwnProperty(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" }), onPress: callback };
  IconButton = IconButton2.IconButton;
  intl = intl2.intl;
  items1 = [hasOwnProperty(View, obj5), hasOwnProperty(CollectiblesShopSearchResultsDefault, {})];
  return metroRequire(View, obj4);
};
