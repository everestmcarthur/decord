// Module ID: 20014
// Function ID: 20015
// Name: useAppChannelBackPressHandler
// Dependencies: [19, 1071, 7908, 5544, 5547, 5543, 5920, 2]
// Exports: default

// Module 20014 (useAppChannelBackPressHandler)
import Constants from "Constants" /* 1071 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import useChatLayout from "useChatLayout" /* 5547 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const ChannelTypes = Constants.ChannelTypes;
const result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelBackPressHandler.tsx");

export default function useAppChannelBackPressHandler(channel) {
  let isActive;
  let isChatOpen;
  channel = channel.channel;
  ({ isActive, isChatOpen } = channel);
  if (isChatOpen === undefined) {
    isChatOpen = false;
  }
  const onCloseChat = channel.onCloseChat;
  let tmp = channel.type === ChannelTypes.DM;
  if (tmp) {
    let obj = channel(onCloseChat[2]);
    tmp = !obj.isDMAppChannelOpenedFromPin(channel.id);
  }
  const items = [, , , ];
  ({ id: arr[0], type: arr[1] } = channel);
  items[2] = isChatOpen;
  items[3] = onCloseChat;
  const callback = react.useCallback(() => {
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    let currentRoute;
    if (rootNavigationRef != null) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
    const tmpResult = useChatLayout;
    const isChatLockedOpen = tmpResult.getChatLayout().isChatLockedOpen;
    const tmpResult5 = NavigationRouteUtils;
    let coerceChannelRouteResult = tmpResult5.coerceChannelRoute(currentRoute);
    const tmp5 = null == coerceChannelRouteResult && isChatLockedOpen;
    if (tmp5) {
      const tmpResult6 = NavigationRouteUtils;
      coerceChannelRouteResult = tmpResult6.coerceGuildsRoute(currentRoute);
    }
    let tmp6 = null != coerceChannelRouteResult;
    if (tmp6) {
      const params = coerceChannelRouteResult.params;
      let channelId;
      if (params != null) {
        channelId = params.channelId;
      }
      tmp6 = channelId === channel.id;
    }
    if (tmp6) {
      let flag;
      const tmp9 = isChatOpen;
      if (tmp9) {
        if (null != onCloseChat) {
          onCloseChat();
          flag = true;
        }
        tmp6 = flag;
      }
      flag = channel.type === ChannelTypes.DM;
      if (flag) {
        const tmpResult7 = conjureDMAppChannel;
        flag = !tmpResult7.isDMAppChannelOpenedFromPin(tmp10.id);
      }
      if (flag) {
        const tmpResult8 = conjureDMAppChannel;
        tmpResult8.closeDMAppChannel(channel.id);
        flag = true;
      }
    }
    return tmp6;
  }, items);
  let tmp5 = isChatOpen(onCloseChat[6]);
  if (isActive) {
    if (isChatOpen) {
      let tmp6 = null;
      isChatOpen = null != onCloseChat;
    }
    if (!isChatOpen) {
      isChatOpen = tmp;
    }
    isActive = isChatOpen;
  }
  tmp5(callback, isActive);
};
