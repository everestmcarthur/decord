// Module ID: 16982
// Function ID: 16983
// Name: App
// Dependencies: [19, 16983, 502, 9504, 12352, 16285, 16984, 16315, 9832, 16646, 16985, 16986, 13141, 10006, 2188, 5399, 16987, 7490, 16988, 16990, 21, 16991, 5908, 16997, 17001, 17002, 11722, 17011, 15841, 17013, 17016, 10695, 17110, 17118, 17121, 9108, 17124, 17126, 17130, 17133, 17134, 17135, 17137, 16172, 17138, 1383, 6770, 15174, 504, 6075, 17140, 14037, 9, 12602, 17142, 18795, 2]
// Exports: default

// Module 16982 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5908 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 6075 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 9108 */;
import GPlayManagerDefault from "GPlayManager" /* 10695 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11722 */;
import StartupProfilerDefault from "StartupProfiler" /* 12602 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15841 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 16172 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16991 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16997 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 17001 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 17002 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 17011 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 17013 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 17016 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 17110 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 17118 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 17121 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 17124 */;
import SoundboardManagerDefault from "SoundboardManager" /* 17126 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 17130 */;
import ICYMIManagerDefault from "ICYMIManager" /* 17133 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 17134 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 17135 */;
import SessionAdManagerDefault from "SessionAdManager" /* 17137 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 17138 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 17140 */;
import AppContainerDefault from "AppContainer" /* 17142 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16983 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9504 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 12352 */;
import RequestReviewStore from "RequestReviewStore" /* 16285 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16984 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 16315 */;
import PromotionsStore from "PromotionsStore" /* 9832 */;
import BitRateStore from "BitRateStore" /* 16646 */;
import ShareStore from "ShareStore" /* 16985 */;
import PermissionVADStore from "PermissionVADStore" /* 16986 */;
import InteractionModalStore from "InteractionModalStore" /* 13141 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 10006 */;
import SubscriptionStore from "SubscriptionStore" /* 2188 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16987 */;
import PhoneStore from "PhoneStore" /* 7490 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16988 */;
import MemoryExperiment from "MemoryExperiment" /* 16990 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6770);
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("components_native/App.tsx");

export default function App() {
  const renderApp = TTITrackerDefault.renderApp;
  renderApp.record();
  const effect = react.useEffect(() => {
    let obj = AccessibilityManagerDefault;
    obj.init();
    let obj2 = AccessibilityFocusLockManagerDefault;
    obj2.initialize();
    let obj3 = SystemTelecomManagerDefault;
    obj3.initialize();
    let obj4 = AccessibilityCallManagerDefault;
    obj4.initialize();
    let obj5 = NotificationTokenManagerDefault;
    obj5.initialize();
    let obj6 = ForegroundServiceManagerDefault;
    obj6.initialize();
    let obj7 = VoiceNotificationManagerDefault;
    obj7.initialize();
    let obj8 = SentMessageIntentsHandlerDefault;
    obj8.init();
    let obj9 = UserSettingsProtoManagerDefault;
    obj9.init();
    let obj10 = NativeRPCServerManagerDefault;
    obj10.init();
    let obj11 = GPlayManagerDefault;
    obj11.initialize();
    let obj12 = MobileVoiceOverlayLifecycleManagerDefault;
    obj12.initialize();
    let obj13 = EmbeddedActivitiesNativeManagerDefault;
    obj13.initialize();
    let obj14 = FramesNativeManagerDefault;
    obj14.initialize();
    let obj15 = MediaPlayerMuteManagerDefault;
    obj15.initialize();
    const obj16 = MediaPlayerManagerDefault;
    obj16.initialize();
    const obj17 = SoundboardManagerDefault;
    obj17.initialize();
    const obj18 = VoiceMessagesPlaybackManagerDefault;
    obj18.initialize();
    MobileNativeUpdateStore.ensureInitialized();
    const obj19 = ICYMIManagerDefault;
    obj19.initialize();
    const obj20 = GameRelationshipManagerDefault;
    obj20.initialize();
    const obj21 = CollectiblesMarketingManagerDefault;
    obj21.initialize();
    const obj22 = SessionAdManagerDefault;
    obj22.initialize();
    const obj23 = VoiceEngineStreamingManagerDefault;
    obj23.initialize();
    const obj24 = TouchEventAnalyticsManagerDefault;
    obj24.initialize();
    const obj25 = stateFromStores(dependencyMap[45]);
    const tmp28 = stateFromStores;
    if (obj25.isIOS()) {
      const tmpResult = IosImageTypesManagerDefault;
      tmpResult.initialize();
    }
    const tmp28Result = tmp28(dependencyMap[47]);
    const result = tmp28Result.initializeRouteManagerIfNeeded();
    return () => {
      const obj = closure_1_1(closure_1_2[24]);
      obj.terminate();
      const obj2 = closure_1_1(closure_1_2[22]);
      obj2.terminate();
      const obj3 = closure_1_1(closure_1_2[31]);
      obj3.terminate();
      const obj4 = closure_1_1(closure_1_2[32]);
      obj4.terminate();
      const obj5 = stateFromStores(closure_1_2[47]);
      obj5.cleanupRouteManager();
      const obj6 = closure_1_1(closure_1_2[44]);
      obj6.terminate();
      const obj7 = closure_1_1(closure_1_2[36]);
      obj7.terminate();
      const obj8 = closure_1_1(closure_1_2[35]);
      obj8.terminate();
      const obj9 = closure_1_1(closure_1_2[30]);
      obj9.terminate();
      const obj10 = closure_1_1(closure_1_2[38]);
      obj10.terminate();
      const obj11 = closure_1_1(closure_1_2[39]);
      obj11.terminate();
      const obj12 = closure_1_1(closure_1_2[40]);
      obj12.terminate();
      const obj13 = closure_1_1(closure_1_2[42]);
      obj13.terminate();
      const obj14 = closure_1_1(closure_1_2[43]);
      obj14.terminate();
      const obj15 = closure_1_1(closure_1_2[27]);
      obj15.terminate();
    };
  }, []);
  let stateFromStores;
  let obj = stateFromStores(504);
  const items = [AuthenticationStore];
  stateFromStores = obj.useStateFromStores(items, () => AuthenticationStore.isAuthenticated());
  const items1 = [stateFromStores];
  const effect1 = react.useEffect(function() {
    const tmp = stateFromStores;
    if (tmp) {
      const token = AuthenticationStore.getToken();
      if (null == token) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Authenticated without a token");
        throw error;
      } else {
        let obj = AuthenticationActionCreatorsDefault;
        obj.startSession(token);
        const obj2 = LocalMessageCacheManagerDefault;
        obj2.initialize();
        const obj3 = PlatformUtils;
        const tmp9 = require;
        if (obj3.isAndroid()) {
          const tmp9Result = tmp9(14037);
          const androidNotificationPermission = tmp9Result.requestAndroidNotificationPermission();
        }
        return () => {
          const obj = closure_1_1(closure_1_2[50]);
          obj.terminate();
        };
      }
    }
  }, items1);
  const effect2 = react.useEffect(() => {
    const tmp = TTITrackerDefault;
    tmp.wasAuthenticated = AuthenticationStore.isAuthenticated();
  }, []);
  const effect3 = react.useEffect(() => {
    const renderAppEffect = TTITrackerDefault.renderAppEffect;
    return renderAppEffect.record();
  }, []);
  StartupProfilerDefault;
  let obj3 = { appEntryKey: "main", children: null };
  AppContainerDefault;
  return <tmp7 profile={stateFromStores(12602).Profiles.App}>{null}</tmp7>;
};
