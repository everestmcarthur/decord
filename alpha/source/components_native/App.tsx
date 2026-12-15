// Module ID: 16442
// Function ID: 16443
// Name: App
// Dependencies: [19, 16443, 502, 9377, 15733, 15746, 16444, 15776, 9705, 16105, 16445, 16446, 12519, 9879, 2185, 5308, 16447, 7388, 16448, 16450, 21, 16451, 5808, 16457, 16461, 16462, 11148, 16471, 15382, 16473, 16476, 10565, 16584, 16592, 16595, 8988, 16598, 16600, 16604, 16607, 16608, 16609, 16611, 15638, 16612, 1381, 6668, 14665, 504, 5974, 16614, 13498, 9, 12000, 16616, 18312, 2]
// Exports: default

// Module 16442 (App)
import TTITrackerDefault from "TTITracker" /* 9 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import AccessibilityFocusLockManagerDefault from "AccessibilityFocusLockManager" /* 5808 */;
import AuthenticationActionCreatorsDefault from "AuthenticationActionCreators" /* 5974 */;
import MediaPlayerMuteManagerDefault from "MediaPlayerMuteManager" /* 8988 */;
import GPlayManagerDefault from "GPlayManager" /* 10565 */;
import ForegroundServiceManagerDefault from "ForegroundServiceManager" /* 11148 */;
import StartupProfilerDefault from "StartupProfiler" /* 12000 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15382 */;
import VoiceEngineStreamingManagerDefault from "VoiceEngineStreamingManager" /* 15638 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16451 */;
import SystemTelecomManagerDefault from "SystemTelecomManager" /* 16457 */;
import AccessibilityCallManagerDefault from "AccessibilityCallManager" /* 16461 */;
import NotificationTokenManagerDefault from "NotificationTokenManager" /* 16462 */;
import VoiceNotificationManagerDefault from "VoiceNotificationManager" /* 16471 */;
import UserSettingsProtoManagerDefault from "UserSettingsProtoManager" /* 16473 */;
import NativeRPCServerManagerDefault from "NativeRPCServerManager" /* 16476 */;
import MobileVoiceOverlayLifecycleManagerDefault from "MobileVoiceOverlayLifecycleManager" /* 16584 */;
import EmbeddedActivitiesNativeManagerDefault from "EmbeddedActivitiesNativeManager" /* 16592 */;
import FramesNativeManagerDefault from "FramesNativeManager" /* 16595 */;
import MediaPlayerManagerDefault from "MediaPlayerManager" /* 16598 */;
import SoundboardManagerDefault from "SoundboardManager" /* 16600 */;
import VoiceMessagesPlaybackManagerDefault from "VoiceMessagesPlaybackManager" /* 16604 */;
import ICYMIManagerDefault from "ICYMIManager" /* 16607 */;
import GameRelationshipManagerDefault from "GameRelationshipManager" /* 16608 */;
import CollectiblesMarketingManagerDefault from "CollectiblesMarketingManager" /* 16609 */;
import SessionAdManagerDefault from "SessionAdManager" /* 16611 */;
import TouchEventAnalyticsManagerDefault from "TouchEventAnalyticsManager" /* 16612 */;
import LocalMessageCacheManagerDefault from "LocalMessageCacheManager" /* 16614 */;
import AppContainerDefault from "AppContainer" /* 16616 */;
import react from "react" /* 19 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16443 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import AudioManagerStore from "AudioManagerStore" /* 9377 */;
import ConnectivityIndicatorStateStore from "ConnectivityIndicatorStateStore" /* 15733 */;
import RequestReviewStore from "RequestReviewStore" /* 15746 */;
import HexagonCampaignPersistedStore from "HexagonCampaignPersistedStore" /* 16444 */;
import LocalPushNotificationStore from "LocalPushNotificationStore" /* 15776 */;
import PromotionsStore from "PromotionsStore" /* 9705 */;
import BitRateStore from "BitRateStore" /* 16105 */;
import ShareStore from "ShareStore" /* 16445 */;
import PermissionVADStore from "PermissionVADStore" /* 16446 */;
import InteractionModalStore from "InteractionModalStore" /* 12519 */;
import MobileAppDatabaseManager from "MobileAppDatabaseManager" /* 9879 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import AccessibilityStore from "AccessibilityStore" /* 5308 */;
import AnalyticsLogStore from "AnalyticsLogStore" /* 16447 */;
import PhoneStore from "PhoneStore" /* 7388 */;
import ICYMISessionStore from "ICYMISessionStore" /* 16448 */;
import MemoryExperiment from "MemoryExperiment" /* 16450 */;
import size from "module_2" /* 2 */;

let tmp;
const IosImageTypesManagerDefault = tmp(6668);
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
          const tmp9Result = tmp9(13498);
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
  return <tmp7 profile={stateFromStores(12000).Profiles.App}>{null}</tmp7>;
};
