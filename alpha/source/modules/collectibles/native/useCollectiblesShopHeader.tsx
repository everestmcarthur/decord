// Module ID: 18184
// Function ID: 18185
// Name: useCollectiblesShopHeader
// Dependencies: [19, 17, 1389, 1073, 1071, 6170, 8860, 21, 5307, 575, 13212, 5826, 1113, 1506, 504, 18185, 9628, 9798, 17152, 8418, 7758, 7700, 1258, 5735, 9803, 6173, 5873, 5877, 10520, 8172, 7486, 8856, 10123, 18186, 2]
// Exports: default

// Module 18184 (useCollectiblesShopHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl4 from "intl" /* 1113 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import Text_Text from "Text/Text" /* 5826 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5877 */;
import QuestConstants from "QuestConstants" /* 6170 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7758 */;
import Constants2 from "Constants" /* 8860 */;
import ShopIcon from "ShopIcon" /* 13212 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

let navigation;

let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let tmp;
const CheckmarkSmallIcon3 = tmp(7700);
function CollectiblesShopHeaderTitle(currentScreen) {
  let items;
  let stringResult;
  currentScreen = currentScreen.currentScreen;
  const tmp = closure_14();
  const obj = { style: tmp.headerTitleContainer, children: items };
  items = [authStore2(ShopIcon.ShopIcon, { size: "md", color: "icon-strong" }), ];
  const obj2 = { variant: "heading-md/semibold", color: "mobile-text-heading-primary", maxFontSizeMultiplier: 2, lineClamp: 1, style: tmp.headerTitle, children: stringResult };
  const Heading = Text_Text.Heading;
  const tmp2 = map1;
  const tmp3 = View;
  const tmp4 = authStore2;
  if (currentScreen === constants.ORBS) {
    const intl2 = tmp5(1113).intl;
    stringResult = intl2.string(tmp5(1113).t.ElYQFS);
  } else {
    const intl = tmp5(1113).intl;
    stringResult = intl.string(tmp5(1113).t.pWG4ze);
  }
  items[1] = tmp4(Heading, obj2);
  return tmp2(tmp3, obj);
}
function CollectiblesShopHeaderRight(currentScreen) {
  let hasUnreadUpdate;
  let intl;
  let intl2;
  let intl3;
  let isOrbchievementsEnabled;
  currentScreen = currentScreen.currentScreen;
  let isMobileShopSearchEnabled;
  let memo;
  let callback1;
  let tmp2 = currentScreen;
  let tmp3 = isMobileShopSearchEnabled;
  let tmp = closure_14();
  let obj = currentScreen(isMobileShopSearchEnabled[13]);
  const stackNavigation = obj.useStackNavigation();
  let obj2 = currentScreen(isMobileShopSearchEnabled[14]);
  let items = [memo];
  const stateFromStores = obj2.useStateFromStores(items, () => memo.getCurrentUser(), []);
  let obj3 = currentScreen(isMobileShopSearchEnabled[15]);
  isMobileShopSearchEnabled = obj3.useIsMobileShopSearchEnabled("collectibles_shop_header");
  let obj4 = currentScreen(isMobileShopSearchEnabled[16]);
  const balance = obj4.useFetchVirtualCurrencyBalance().balance;
  let obj5 = currentScreen(isMobileShopSearchEnabled[17]);
  const isEligibleForQuests = obj5.getIsEligibleForQuests();
  const obj6 = currentScreen(isMobileShopSearchEnabled[18]);
  const orbBalanceEntrypoint = obj6.useOrbBalanceEntrypoint({ location: "MobileCollectiblesShopHeader" });
  const openBalanceWidgetActionSheet = orbBalanceEntrypoint.openBalanceWidgetActionSheet;
  const items1 = [currentScreen];
  ({ isOrbchievementsEnabled, hasUnreadUpdate } = orbBalanceEntrypoint);
  memo = balance.useMemo(() => {
    let CheckmarkSmallIcon;
    let CheckmarkSmallIcon1;
    let CheckmarkSmallIcon2;
    let intl;
    let intl2;
    let intl3;
    let obj = {
      label: intl.string(intl4.t["xNiB/O"]),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM, screen: constants.FEATURED_PAGE };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[19]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[19]);
        items[0] = stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_FEATURED_PAGE_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon
    };
    intl = intl4.intl;
    CheckmarkSmallIcon = undefined;
    if (currentScreen === constants.FEATURED_PAGE) {
      CheckmarkSmallIcon = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(intl4.t.RSyoZu),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM, screen: constants.SHOP_ALL };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[19]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[19]);
        items[0] = stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_SHOP_ALL_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon1
    };
    intl2 = intl4.intl;
    CheckmarkSmallIcon1 = undefined;
    if (currentScreen === constants.SHOP_ALL) {
      CheckmarkSmallIcon1 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(intl4.t.fG3RIg),
      action() {
        let items;
        const obj = { analyticsLocations: items, analyticsSource: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM, screen: constants.ORBS };
        const openCollectiblesShopMobile = currentScreen(isMobileShopSearchEnabled[19]).openCollectiblesShopMobile;
        items = [];
        currentScreen(isMobileShopSearchEnabled[19]);
        items[0] = stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP_MOBILE_ORBS_MENU_ITEM;
        const result = openCollectiblesShopMobile(obj);
      },
      trailingIndicator: CheckmarkSmallIcon2
    };
    intl3 = intl4.intl;
    CheckmarkSmallIcon2 = undefined;
    if (currentScreen === constants.ORBS) {
      CheckmarkSmallIcon2 = CheckmarkSmallIcon3.CheckmarkSmallIcon;
    }
    items[2] = obj3;
    return items;
  }, items1);
  const items2 = [balance, currentScreen, openBalanceWidgetActionSheet];
  let id;
  const callback = balance.useCallback(() => {
    let COLLECTIBLES_SHOP;
    let intl;
    let intl2;
    let obj2;
    let obj3;
    let obj = { balance, primaryButtonConfig: obj2, secondaryButtonConfig: obj3, source: AnalyticsLocationDefault.COLLECTIBLES_SHOP, analyticsPage: COLLECTIBLES_SHOP, openCtaObject: AnalyticsLocationDefault.ORB_WALLET_OPEN_FROM_BALANCE_PILL };
    obj2 = {
      buttonText: intl.string(intl4.t.SymzJC),
      onButtonPress() {
        const obj = stackNavigation(isMobileShopSearchEnabled[22]);
        const obj2 = { type: "GO_TO_QUEST_HOME", source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP, balance };
        obj.track(callback1.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = stackNavigation(isMobileShopSearchEnabled[23]);
        obj3.hideActionSheet();
        const obj4 = currentScreen(isMobileShopSearchEnabled[24]);
        const obj5 = { mergeExistingRoutes: true, filter: constants2.VIRTUAL_CURRENCY, fromContent: currentScreen(isMobileShopSearchEnabled[25]).QuestContent.ORBS_BALANCE_MENU };
        obj4.openQuestHome(obj5);
      }
    };
    intl = intl4.intl;
    obj3 = {
      buttonText: intl2.string(intl4.t["/g10LC"]),
      onButtonPress() {
        const obj = stackNavigation(isMobileShopSearchEnabled[22]);
        const obj2 = { type: "GO_BACK", source: stackNavigation(isMobileShopSearchEnabled[20]).COLLECTIBLES_SHOP, balance };
        obj.track(callback1.ORB_BALANCE_ACTION_SHEET_ACTION, obj2);
        const obj3 = stackNavigation(isMobileShopSearchEnabled[23]);
        obj3.hideActionSheet();
      }
    };
    intl2 = intl4.intl;
    const tmp = openBalanceWidgetActionSheet;
    if (currentScreen === constants.ORBS) {
      COLLECTIBLES_SHOP = metroImportAll.SHOP_ORBS_TAB;
    } else {
      COLLECTIBLES_SHOP = metroImportAll.COLLECTIBLES_SHOP;
    }
    tmp(obj);
  }, items2);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const items3 = [currentScreen, id];
  callback1 = obj7.useCallback(() => {
    let items;
    if (null != id) {
      const obj2 = { cta_name: "wishlist header button", page_type: currentScreen };
      const obj = AnalyticsUtilsDefault;
      obj.track(metroImportDefault.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      const obj3 = ModalActionCreatorsDefault;
      obj3.popAll();
      const obj4 = { userId: tmp, sourceAnalyticsLocations: items, initialSection: UserProfileSections.WISHLIST };
      items = [];
      const tmp8 = showUserProfileActionSheetDefault;
      items[0] = AnalyticsLocationDefault.COLLECTIBLES_SHOP;
      tmp8(obj4);
    }
  }, items3);
  const items4 = [stackNavigation];
  const items5 = [id, isMobileShopSearchEnabled, memo, callback1];
  const callback2 = obj7.useCallback(() => {
    stackNavigation.navigate(constants.COLLECTIBLES_SHOP_SEARCH);
  }, items4);
  const obj8 = { style: tmp.headerRightContainer, children: null };
  if (!isEligibleForQuests) {
    let tmp17;
    let tmp18;
    let tmp17Result;
    if (!isOrbchievementsEnabled) {
      tmp17 = closure_12;
      const obj9 = { balance };
      tmp18 = closure_12(tmp2(tmp3[28]).BalanceWidgetPill, obj9);
    }
    const items6 = [tmp18, , ];
    if (isMobileShopSearchEnabled) {
      const obj10 = { accessibilityLabel: intl2.string(tmp2(tmp3[12]).t["5h0QOP"]), variant: "tertiary", size: "sm", icon: tmp17(tmp2(tmp3[30]).MagnifyingGlassIcon, { size: "sm", color: "redesign-button-tertiary-text" }), onPress: callback2 };
      const IconButton2 = tmp2(tmp3[29]).IconButton;
      intl2 = tmp2(tmp3[12]).intl;
      tmp17Result = tmp17(IconButton2, obj10);
    } else {
      tmp17Result = null != stateFromStores;
      if (tmp17Result) {
        const obj11 = { accessibilityLabel: intl.string(tmp2(tmp3[12]).t["7lZ31J"]), variant: "tertiary", size: "sm", icon: tmp17(tmp2(tmp3[31]).HeartIcon, { size: "sm", color: "redesign-button-tertiary-text" }), onPress: callback1 };
        let IconButton = tmp2(tmp3[29]).IconButton;
        intl = tmp2(tmp3[12]).intl;
        tmp17Result = tmp17(IconButton, obj11);
      }
    }
    items6[1] = tmp17Result;
    const obj12 = {
      items: tmp14,
      align: "below",
      title: intl3.string(tmp2(tmp3[12]).t.nSFuC0),
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          let intl;
          ref = ref.ref;
          const merged = Object.assign(ref, Object.assign({ ref: 0 }));
          const obj = { ref, variant: "tertiary", accessibilityLabel: intl.string(currentScreen(isMobileShopSearchEnabled[12]).t.nSFuC0), size: "sm", icon: closure_1_12(currentScreen(isMobileShopSearchEnabled[33]).MenuIcon, { size: "sm", color: "redesign-button-tertiary-text" }) };
          const IconButton = currentScreen(isMobileShopSearchEnabled[29]).IconButton;
          const merged1 = Object.assign(merged);
          intl = currentScreen(isMobileShopSearchEnabled[12]).intl;
          return closure_1_12(IconButton, obj);
        }
    };
    const ContextMenu = tmp2(tmp3[32]).ContextMenu;
    intl3 = tmp2(tmp3[12]).intl;
    items6[2] = tmp17(ContextMenu, obj12, currentScreen);
    obj8.children = items6;
    return tmp15(tmp16, obj8);
  }
  tmp18 = closure_12(tmp2(tmp3[28]).BalanceWidgetPillButton, { balance, onPress: callback, showNotificationBadge: hasUnreadUpdate });
  tmp17 = closure_12;
}
const View = react_native.View;
const constants = CollectiblesShopConstants.CollectiblesMobileShopScreen;
({ AnalyticEvents: metroImportDefault, AnalyticsPages: metroImportAll, UserSettingsSections: c9 } = Constants);
const RewardFilterTypes = QuestConstants.RewardFilterTypes;
const UserProfileSections = Constants2.UserProfileSections;
({ jsx: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { headerTitleContainer: obj2, headerTitle: { flexShrink: 1 }, headerRightContainer: obj3 };
obj2 = { width: "100%", flexDirection: "row", alignItems: "center", marginTop: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", justifyContent: "flex-end", alignItems: "center", gap: nativeDefault.space.PX_8, marginTop: nativeDefault.space.PX_8 };
let closure_14 = createStyles(obj);
let result = size.fileFinishedImporting("modules/collectibles/native/useCollectiblesShopHeader.tsx");

export default function useCollectiblesShopHeader() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const currentScreen = obj.currentScreen;
  const obj2 = currentScreen(1506);
  navigation = obj2.useNavigation();
  const items = [navigation, currentScreen];
  const layoutEffect = react.useLayoutEffect(() => {
    let obj = {
      headerTitle() {
        const obj = { currentScreen };
        return closure_2_12(CollectiblesShopHeaderTitle, obj);
      },
      headerRight() {
        const obj = { currentScreen };
        return closure_2_12(CollectiblesShopHeaderRight, obj);
      }
    };
    navigation.setOptions(obj);
  }, items);
};
