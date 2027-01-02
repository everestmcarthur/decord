// Module ID: 20299
// Function ID: 20300
// Name: ChannelSecondaryViewChatNavigator
// Dependencies: [19, 21, 10894, 5398, 575, 11596, 12261, 5539, 7535, 9285, 15320, 9304, 5431, 5355, 12724, 2]
// Exports: default

// Module 20299 (ChannelSecondaryViewChatNavigator)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import HeaderShared from "HeaderShared" /* 9285 */;
import ChannelContainer2 from "ChannelContainer" /* 11596 */;
import react from "react" /* 19 */;
import NativeStackView from "NativeStackView" /* 10894 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let obj2;
let obj3;
function ChannelSecondaryViewChatScreen(arg0) {
  let channelId;
  let guildId;
  ({ channelId, guildId } = arg0);
  react.useRef(null);
  const ChannelContainer = ChannelContainer2.ChannelContainer;
  return <ChannelContainer guildId={guildId} channelId={channelId}>{null}</ChannelContainer>;
}
const jsx = Fragment.jsx;
let closure_5 = NativeStackView.createNativeStackNavigator();
let createStyles = createStyles_mod;
let obj = { header: obj2, actions: obj3 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { marginRight: nativeDefault.space.PX_16 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx");

export default function ChannelSecondaryViewChatNavigator(navigation) {
  let Navigator;
  let obj3;
  let obj4;
  navigation = navigation.navigation;
  const params = navigation.route.params;
  const tmp = closure_6();
  dependencyMap = tmp;
  const tmp4 = params(5539)();
  let obj = navigation(7535);
  const accessibilityNativeStackOptions = obj.useAccessibilityNativeStackOptions();
  const channelId = params.channelId;
  const items = [tmp.header];
  const header = accessibilityNativeStackOptions.useCallback((arg0) => {
    const obj = { style: header.header };
    const renderHeader = HeaderShared.renderHeader;
    HeaderShared;
    const merged = Object.assign(arg0);
    return renderHeader(obj);
  }, items);
  const items1 = [channelId, tmp, navigation, accessibilityNativeStackOptions, header];
  const memo = accessibilityNativeStackOptions.useMemo(() => {
    let actions;
    let obj2;
    let obj = {
      header,
      headerTitle() {
        const obj = { channelId, screenIndex: "channel-secondary-view-chat", isNavigationScreen: true };
        return channelId(params(actions[10]), obj);
      },
      headerRight() {
        const obj = { containerStyle: actions.actions, channelId, screenIndex: "channel-secondary-view-chat" };
        return channelId(params(actions[11]), obj);
      },
      headerLeft: obj2.getRenderBackImage(navigation)
    };
    obj2 = HeaderShared;
    const merged = Object.assign(accessibilityNativeStackOptions);
    return obj;
  }, items1);
  let obj2 = { gradient: tmp4, children: channelId(Navigator, obj3) };
  obj3 = { screenOptions: memo, children: channelId(header.Screen, obj4) };
  obj4 = {
    name: "chat",
    children() {
      return <ChannelSecondaryViewChatScreen channelId={params.channelId} guildId={params.guildId} />;
    }
  };
  const ThemeContextProvider = navigation(5431).ThemeContextProvider;
  Navigator = header.Navigator;
  const tmp9 = channelId(ThemeContextProvider, obj2);
  let tmp8Result = tmp9;
  const obj5 = navigation(5355);
  const tmp2 = params;
  const tmp8 = channelId;
  if (obj5.isDuo()) {
    const obj6 = { children: tmp9 };
    tmp8Result = tmp8(tmp2(12724), obj6);
  }
  return tmp8Result;
};
