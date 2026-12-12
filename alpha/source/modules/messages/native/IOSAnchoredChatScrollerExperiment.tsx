// Module ID: 9836
// Function ID: 9837
// Name: IOSAnchoredChatScrollerExperiment
// Dependencies: [1453, 1381, 9837, 2]
// Exports: isIOSAnchoredChatScrollerEnabled, shouldUseIOSAnchoredChatScroller

// Module 9836 (IOSAnchoredChatScrollerExperiment)
import PlatformUtils from "PlatformUtils" /* 1381 */;
import react_nativeDefault from "react-native" /* 9837 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let isIOSResult;

let obj2;
let obj = { name: "2026-09-ios-anchored-chat-scroller", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/native/IOSAnchoredChatScrollerExperiment.tsx");

export function shouldUseIOSAnchoredChatScroller(location) {
  const obj = { location: location.location };
  return config.getConfig(obj).enabled;
}
export function isIOSAnchoredChatScrollerEnabled() {
  let tmp = isIOSResult;
  if (isIOSResult == null) {
    const obj = PlatformUtils;
    isIOSResult = obj.isIOS();
    if (isIOSResult) {
      const obj2 = react_nativeDefault;
      let prop;
      if (obj2 != null) {
        prop = obj2.getConstants().isAnchoredChatScrollerEnabled;
      }
      isIOSResult = true === prop;
    }
    tmp = isIOSResult;
  }
  return tmp;
}
