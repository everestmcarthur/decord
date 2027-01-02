// Module ID: 9311
// Function ID: 9312
// Name: AppChannelChatPanelStore
// Dependencies: [19, 1071, 7908, 9312, 2]
// Exports: canShowAppChannelBottomBarChatButton, closeAppChannelChatPanel, isAppChannelChatPanelOpen, openAppChannelChatPanel, registerAppChannelChatPanelController, setAppChannelChatPanelOpenState, useIsAppChannelChatPanelOpen

// Module 9311 (AppChannelChatPanelStore)
import Constants from "Constants" /* 1071 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import conjurePinnableProject from "conjurePinnableProject" /* 9312 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function notifyListeners() {
  for (const item10005 of set2) {
    let item10005Result = item10005();
    continue;
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set2.add(arg0);
  return () => {
    set2.delete(closure_0);
  };
}
const ChannelTypes = Constants.ChannelTypes;
const map = new Map();
const set = new Set();
const set1 = new Set();
const set2 = new Set();
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannelChatPanelStore.tsx");

export function canShowAppChannelBottomBarChatButton(type, project) {
  let tmp2 = tmp;
  if (tmp2) {
    const obj = conjureDMAppChannel;
    tmp2 = !obj.isDMAppChannelOpenedFromPin(type.id);
  }
  let tmp5 = !tmp;
  if (type.type === ChannelTypes.DM) {
    let tmp6 = !tmp2;
    if (tmp6) {
      let projectHasBotSurfaceResult = null == project;
      if (!projectHasBotSurfaceResult) {
        const obj2 = conjurePinnableProject;
        projectHasBotSurfaceResult = obj2.projectHasBotSurface(project);
      }
      tmp6 = projectHasBotSurfaceResult;
    }
    tmp5 = tmp6;
  }
  return tmp5;
}
export function registerAppChannelChatPanelController(arg0, open) {
  let closure_0 = arg0;
  let closure_1 = open;
  const result = map.set(arg0, open);
  if (set1.delete(arg0)) {
    open.open();
  }
  return () => {
    const obj = map;
    if (map.get(closure_0) === open) {
      obj.delete(closure_0);
      if (set.delete(closure_0)) {
        notifyListeners();
      }
    }
  };
}
export function setAppChannelChatPanelOpenState(arg0, arg1) {
  const hasItem = set.has(arg0) || set1.has(arg0);
  const tmp3 = arg1;
  if (tmp3) {
    set.add(arg0);
    set1.delete(arg0);
  } else {
    set.delete(arg0);
  }
  const hasItem1 = obj.has(arg0) || set1.has(arg0);
  if (hasItem !== hasItem1) {
    notifyListeners();
  }
}
export function isAppChannelChatPanelOpen(channelId) {
  const hasItem = set.has(channelId) || set1.has(channelId);
  return hasItem;
}
export function useIsAppChannelChatPanelOpen(arg0) {
  let closure_0 = arg0;
  return react.useSyncExternalStore(subscribe, () => {
    let hasItem = set.has(closure_0);
    const tmp = closure_0;
    if (!hasItem) {
      hasItem = set1.has(tmp);
    }
    return hasItem;
  }, () => false);
}
export function openAppChannelChatPanel(arg0) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.queueIfUnmounted;
  if (flag === undefined) {
    flag = false;
  }
  const value = map.get(arg0);
  if (null != value) {
    value.open();
    return true;
  } else if (flag) {
    const hasItem = set.has(arg0) || set1.has(arg0);
    set1.add(arg0);
    if (!hasItem) {
      notifyListeners();
    }
    return true;
  } else {
    return false;
  }
}
export function closeAppChannelChatPanel(arg0) {
  const deleteResult = set1.delete(arg0);
  const value = map.get(arg0);
  if (null != value) {
    value.close();
    if (deleteResult) {
      notifyListeners();
    }
  } else {
    const tmp3 = set.delete(arg0) || deleteResult;
    if (tmp3) {
      notifyListeners();
    }
  }
}
