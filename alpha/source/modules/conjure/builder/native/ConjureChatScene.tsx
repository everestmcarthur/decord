// Module ID: 19168
// Function ID: 19169
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 1389, 2124, 7928, 7883, 5486, 7940, 7891, 5498, 21, 5307, 575, 1506, 19169, 1634, 19170, 1648, 1712, 504, 19171, 7878, 10896, 7732, 10923, 19172, 19173, 15276, 19175, 19176, 5501, 19177, 6017, 10902, 7916, 5487, 19178, 10933, 10938, 1659, 19179, 19181, 5837, 5843, 7958, 7913, 19183, 13983, 19189, 5735, 19190, 10894, 19287, 13992, 19295, 1113, 4443, 17330, 19256, 6016, 19253, 19261, 19252, 19299, 19300, 7894, 14797, 14804, 1507, 19301, 19302, 12616, 19305, 19306, 19315, 19316, 19182, 7979, 19317, 9177, 10692, 5826, 5840, 19338, 19361, 19363, 19366, 19375, 10940, 19226, 19382, 5479, 5478, 6955, 2]
// Exports: default

// Module 19168 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5478 */;
import RootNavigationRef from "RootNavigationRef" /* 5479 */;
import FramesConstants from "FramesConstants" /* 5498 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5735 */;
import spring_spring from "spring/spring" /* 5837 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 6955 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7878 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7894 */;
import conjureAppInServer from "conjureAppInServer" /* 7916 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7958 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10894 */;
import ConjureRemix from "ConjureRemix" /* 10896 */;
import openConjureDestination2 from "openConjureDestination" /* 10902 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13992 */;
import restartFrames from "restartFrames" /* 14804 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19176 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19179 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 19190 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 19252 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19287 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 19295 */;
import ConjureChatMoreSheet from "ConjureChatMoreSheet" /* 19306 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7928 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7883 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 7940 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7891 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5307 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureChatMoreSheetDefault = ConjureChatMoreSheet;
let _require, c6, navigation, set;

let c10;
let closure_18;
let closure_19;
let closure_20;
let metroImportDefault;
let metroRequire;
let tmp2;
let unpackModuleId;
const springPresets = tmp2(5843);
function isShowingProject(arg0, isFocused) {
  let findLastResult;
  let index;
  let routes;
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let rootState;
  if (rootNavigationRef != null) {
    rootState = rootNavigationRef.getRootState();
  }
  if (rootState != null) {
    const routes1 = rootState.routes;
    const substr = routes1.slice(0, rootState.index + 1);
    findLastResult = substr.findLast((name) => "modal" !== name.name);
  }
  if (null != isFocused) {
    let name;
    if (findLastResult != null) {
      name = findLastResult.name;
    }
    const tmp13 = "conjure" === name && isFocused.isFocused();
    return tmp13;
  } else {
    const tmpResult = NavigationRouteUtils;
    const coerceMainRouteResult = tmpResult.coerceMainRoute(findLastResult);
    let state;
    if (coerceMainRouteResult != null) {
      state = coerceMainRouteResult.state;
    }
    let tmp8;
    const coerceChannelRoute = NavigationRouteUtils.coerceChannelRoute;
    NavigationRouteUtils;
    if (state != null) {
      ({ index, routes } = state);
      if (index == null) {
        index = 0;
      }
      tmp8 = routes[index];
    }
    const coerceChannelRouteResult = coerceChannelRoute(tmp8);
    let subRouteId;
    if (coerceChannelRouteResult != null) {
      subRouteId = coerceChannelRouteResult.params.subRouteId;
    }
    return subRouteId === arg0;
  }
}
function BackPressHandler(onBackPress) {
  onBackPress = onBackPress.onBackPress;
  const obj = useNavigatorBackPressHandler;
  obj.useNavigatorBackPressHandler(onBackPress);
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
({ ActivityIndicator: metroRequire, View: metroImportDefault } = react_native);
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ closeConnection: c10, openConjureBuilder: unpackModuleId } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_18, Fragment: closure_19, jsxs: closure_20 } = Fragment);
let closure_21 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { flex: 1, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, stage: { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 }, card: { flex: 1, borderRadius: nativeDefault.radii.xl, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 });
  ({ flex: 1, borderRadius: nativeDefault.radii.xl, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_23 = { code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_24 = { code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})" };
let closure_25 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:chatShown?-Math.max(0,keyboardHeight.get()-safeAreaBottom):0}]};})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let PreviewFrame;
  let Provider;
  let Provider2;
  let Text3;
  let View2;
  let _undefined;
  let _undefined2;
  let bottom;
  let c20;
  let c32;
  let closure_3;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isResolving;
  let items55;
  let items61;
  let items62;
  let items63;
  let items64;
  let items65;
  let items66;
  let items67;
  let items68;
  let items69;
  let items70;
  let items71;
  let items72;
  let items73;
  let items74;
  let obj15;
  let obj21;
  let obj23;
  let obj32;
  let obj34;
  let obj38;
  let obj39;
  let obj40;
  let obj41;
  let obj42;
  let obj45;
  let obj46;
  let onExit;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let str7;
  let str8;
  let sum;
  let tmp108;
  let tmp109;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp116;
  let tmp118;
  let tmp119;
  let tmp12;
  let tmp120;
  let tmp121;
  let tmp13;
  let tmp133;
  let tmp15;
  let tmp16;
  let tmp169;
  let tmp17;
  let tmp172;
  let tmp18;
  let tmp182Result;
  let tmp184Result10;
  let tmp187;
  let tmp208;
  let tmp212;
  let tmp4Result11;
  let tmp4Result13;
  let tmp54;
  let tmp64;
  let tmp65;
  let tmp68;
  let tmp69;
  let tmp72;
  let tmp73;
  let tmpResult51;
  let top;
  let widgetApplicationId;
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
  let stateFromStores;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views;
  let availability;
  let activeMode;
  let setMode;
  let frameSurface;
  let frameSurfaceOptions;
  let setFrameSurface;
  let appChannel;
  let setAppChannel;
  let view;
  let setView;
  c20 = undefined;
  closure_21 = undefined;
  let onAddBot;
  let callback1;
  let c24;
  let ref;
  let closure_26;
  let closure_27;
  let canAnnotate;
  let c29;
  let result1;
  let c31;
  c32 = undefined;
  let sharedValue;
  let callback5;
  let canShare;
  let stateFromStores6;
  let stateFromStores7;
  projectGuildId = undefined;
  let callback7;
  let memo4;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let closure_45;
  let callback12;
  let callback13;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback14;
  let customId;
  let closure_52;
  let callback15;
  let key;
  onExit = undefined;
  let callback16;
  let callback17;
  let stateFromStores8;
  let preview;
  let conjureRemoveTarget;
  let closure_61;
  let closure_62;
  let isFocused;
  let stateFromStores9;
  let closure_65;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  let obj = guildId(navigation[15]);
  navigation = obj.useNavigation();
  let obj2 = previewAppId;
  let tmp4 = projectId;
  const context = previewAppId.useContext(projectId(navigation[16]));
  let tmp6 = null != context;
  _asyncToGenerator = tmp6;
  let tmp7 = projectId(navigation[17])();
  ({ top, bottom } = tmp7);
  const tmp8 = closure_21(bottom);
  let tmp9 = projectId(navigation[18])();
  [tmp12, tmp13] = stateFromStores(previewAppId.useState(0), 2);
  const tmp11 = stateFromStores(previewAppId.useState(0), 2);
  let tmp14 = guildId(navigation[19]);
  let items = [callback1, , , ];
  const useKeyboardHandler = tmp14.useKeyboardHandler;
  items[1] = guildId(navigation[20]).scheduleOnRN;
  items[2] = tmp13;
  items[3] = bottom;
  let c0;
  let c1;
  let c2;
  [tmp15, tmp16, tmp17, tmp18] = items;
  let obj3 = { onEnd: ConjureChatSceneTsx1 };
  class ConjureChatSceneTsx1 {
    constructor(height) {
      _undefined(c1, Math.max(0, height.height - c2));
    }
  }
  const items1 = [tmp16, tmp17, tmp18];
  ConjureChatSceneTsx1.__closure = items1;
  ConjureChatSceneTsx1.__workletHash = 12344605944798;
  ConjureChatSceneTsx1.__initData = tmp15;
  const items2 = [bottom];
  useKeyboardHandler(obj3, items2);
  let tmp20 = frameSurfaceOptions;
  const items3 = [frameSurfaceOptions];
  const items4 = [projectId];
  const tmpResult = tmp(tmp2[21]);
  stateFromStores = tmpResult.useStateFromStores(items3, () => {
    let project = ConjureProjectStore.getProject(projectId);
    if (project == null) {
      project = null;
    }
    return project;
  }, items4);
  const tmpResult34 = tmp(tmp2[22]);
  const trackConjureBuilderOpened = tmpResult34.useTrackConjureBuilderOpened(projectId, entryPoint);
  const items5 = [frameSurfaceOptions];
  const items6 = [projectId];
  const tmpResult35 = tmp(tmp2[21]);
  const stateFromStoresObject = tmpResult35.useStateFromStoresObject(items5, () => {
    let guild_id;
    let name;
    let prop;
    let result;
    const project = ConjureProjectStore.getProject(projectId);
    const obj2 = { projectExists: null != project, projectUnavailable: result, projectName: name, projectGuildId: guild_id, previewAppId: prop };
    const obj3 = ConjureActionCreators;
    result = obj3.isConjureProjectUnavailable(projectId);
    const obj = ConjureProjectStore;
    const tmp = projectId;
    if (!result) {
      result = "failed" === obj.getProjectLoadStatus(tmp);
    }
    name = undefined;
    if (project != null) {
      name = project.name;
    }
    if (name == null) {
      name = null;
    }
    guild_id = undefined;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    prop = undefined;
    if (project != null) {
      prop = project.preview_application_id;
    }
    if (prop == null) {
      prop = null;
    }
    return obj2;
  }, items6);
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const projectUnavailable = stateFromStoresObject.projectUnavailable;
  const items7 = [frameSurfaceOptions];
  const items8 = [projectId];
  const tmpResult36 = tmp(tmp2[21]);
  stateFromStores1 = tmpResult36.useStateFromStores(items7, () => {
    let result = null == ConjureProjectStore.getProject(projectId);
    const tmp = projectId;
    if (result) {
      const obj = ConjureRemix;
      result = obj.isConjureRemixCreating(tmp);
    }
    return result;
  }, items8);
  const items9 = [frameSurfaceOptions];
  const items10 = [guildId, tmp6];
  const tmpResult37 = tmp(tmp2[21]);
  let tmp25 = tmpResult37.useStateFromStores(items9, () => {
    let ownedProjectsFetchState;
    if (closure_3) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items10) || stateFromStores1;
  if (!tmp25) {
    tmp25 = tmp6 && !projectExists && !projectUnavailable;
    const tmp26 = tmp6 && !projectExists && !projectUnavailable;
  }
  const items11 = [tmp20, frameSurface];
  const items12 = [projectId];
  const tmpResult38 = tmp(tmp2[21]);
  const stateFromStores2 = tmpResult38.useStateFromStores(items11, () => {
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
    const tmp = projectId;
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    return integrationStatus;
  }, items12);
  let preview_ready;
  if (stateFromStores2 != null) {
    preview_ready = stateFromStores2.preview_ready;
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  const useApplication = tmp(tmp2[25]).useApplication;
  tmp(tmp2[25]);
  isLoading = useApplication(previewAppId).isLoading;
  const items13 = [appChannel];
  const items14 = [projectId];
  const tmpResult40 = tmp(tmp2[21]);
  const stateFromStores3 = tmpResult40.useStateFromStores(items13, () => ConjurePublishStatusStore.getPublishStatus(projectId), items14);
  const items15 = [setFrameSurface];
  const items16 = [projectId];
  const tmpResult41 = tmp(tmp2[21]);
  const stateFromStores4 = tmpResult41.useStateFromStores(items15, () => ConjureLastPublishStatusStore.getPublishStatus(projectId), items16);
  const tmpResult42 = tmp(tmp2[26]);
  const fallbackConjurePublishStatus = tmpResult42.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
  previewAppChannels = undefined;
  if (stateFromStores3 != null) {
    previewAppChannels = stateFromStores3.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let preview_app_channels;
    if (stateFromStores2 != null) {
      preview_app_channels = stateFromStores2.preview_app_channels;
    }
    previewAppChannels = preview_app_channels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores4 != null) {
      previewAppChannels1 = stateFromStores4.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  let tmp38;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp38 = views.views;
    }
  }
  views = tmp38;
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  let publishState;
  if (stateFromStores3 != null) {
    publishState = stateFromStores3.publishState;
  }
  if (publishState == null) {
    let publishState1;
    if (stateFromStores4 != null) {
      publishState1 = stateFromStores4.publishState;
    }
    publishState = publishState1;
  }
  if (publishState == null) {
    publishState = null;
  }
  const items17 = [setMode];
  const items18 = [projectId];
  const tmpResult43 = tmp(tmp2[21]);
  const stateFromStores5 = tmpResult43.useStateFromStores(items17, () => {
    const connState = ConjureConnectionStore.getConnState(projectId);
    return "failed" === connState || "closed" === connState;
  }, items18);
  const tmp44 = tmp4(tmp2[27])(projectId);
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp38 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[28]).useConjurePreviewMode;
  tmp(tmp2[28]);
  const tmp42 = setMode;
  if (stateFromStores2 != null) {
    has_activity = stateFromStores2.has_activity;
  }
  prop = undefined;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  prop1 = undefined;
  if (stateFromStores2 != null) {
    prop1 = stateFromStores2.owner_authorization_revoked;
  }
  prop2 = undefined;
  if (stateFromStores2 != null) {
    prop2 = stateFromStores2.test_app_authorization_missing;
  }
  const conjurePreviewMode = useConjurePreviewMode(obj4);
  availability = conjurePreviewMode.availability;
  activeMode = conjurePreviewMode.activeMode;
  setMode = conjurePreviewMode.setMode;
  frameSurface = conjurePreviewMode.frameSurface;
  frameSurfaceOptions = conjurePreviewMode.frameSurfaceOptions;
  setFrameSurface = conjurePreviewMode.setFrameSurface;
  appChannel = conjurePreviewMode.appChannel;
  setAppChannel = conjurePreviewMode.setAppChannel;
  view = conjurePreviewMode.view;
  setView = conjurePreviewMode.setView;
  ({ frameLaunchParams, widgetApplicationId, isResolving } = conjurePreviewMode);
  const tmpResult45 = tmp(tmp2[29]);
  const conjurePreviewModeRequests = tmpResult45.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult46 = tmp(tmp2[30]);
  const conjureTraceRequests = tmpResult46.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp54, c20] = stateFromStores(obj2.useState(null), 2);
  stateFromStores(obj2.useState(null), 2);
  const tmp10Result8 = stateFromStores(obj2.useState(null), 2);
  closure_21 = tmp10Result8[1];
  const items19 = [projectId, tmp6, stateFromStores1];
  let first = tmp10Result8[0];
  const effect = obj2.useEffect(() => {
    const tmp = stateFromStores1;
    if (!tmp) {
      const tmp2 = closure_3;
      if (tmp2) {
        const tmp4 = projectId;
        if (null == ConjureProjectStore.getProject(projectId)) {
          const obj2 = ConjureActionCreators;
          const missingConjureProjectNow = obj2.fetchMissingConjureProjectNow(tmp4);
        }
      }
      const obj = ConjureActionCreators;
      const project = obj.getProject(projectId);
      project.then(() => closure_1_20(projectId), () => closure_1_21(projectId));
    }
  }, items19);
  const tmp58 = null != previewAppId && null != tmp4(tmp2[32])(previewAppId);
  const items20 = [projectId, guildId];
  onAddBot = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
    let c2;
    let closure_0;
    let obj2;
    let v1;
    if (navigation === 2) {
      navigation = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "JSON" };
      }
    } else {
      try {
        navigation = 2;
        if (0 === projectId) {
          if (arg0 === 1) {
            navigation = 3;
            throw value;
          } else if (arg0 === 2) {
            navigation = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            projectId = 1;
            const obj4 = tmp3(navigation[33]);
            navigation = 1;
            const obj6 = { value: obj4.retryConjurePreviewBot(projectId, guildId), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          navigation = 3;
          throw value;
        } else if (arg0 === 2) {
          navigation = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          if (!value) {
            const obj = { text: obj2.conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0), variant: "critical" };
            const open = projectId(navigation[34]).open;
            const tmp7 = projectId(navigation[34]);
            obj2 = tmp3(navigation[33]);
            open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj);
          }
          navigation = 3;
          return { value: "JSON", done: "JSON" };
        }
      } catch (tmp17) {
        navigation = 3;
        throw tmp17;
      }
    }
  }), items20);
  const items21 = [stateFromStores];
  callback1 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { type: "bot_dm", botUserId: obj2.conjureProductionBotUserId(tmp) };
      const openConjureDestination = openConjureDestination2.openConjureDestination;
      openConjureDestination2;
      obj2 = conjureAppInServer;
      const result = openConjureDestination(obj);
    }
  }, items21);
  [tmp64, tmp65] = stateFromStores(obj2.useState(false), 2);
  c24 = tmp65;
  stateFromStores(obj2.useState(false), 2);
  ref = obj2.useRef(null);
  [tmp68, tmp69] = stateFromStores(obj2.useState(false), 2);
  let tmp70 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  const tmp60 = _asyncToGenerator;
  if (null != stateFromStores2) {
    tmp70 = tmp59;
  }
  [tmp72, tmp73] = stateFromStores(useState(tmp70), 2);
  stateFromStores(useState(tmp70), 2);
  const tmp10Result12 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp10Result12[0] !== projectId) {
    tmp10Result12[1](projectId);
    tmp65(false);
    tmp69(false);
    tmp73(null);
  }
  let tmp79 = 0 === availability.modes.length;
  if (tmp79) {
    let tmp80 = "automod" === surface;
    if (!tmp80) {
      let tmp81 = null == surface;
      if (tmp81) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[37]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp81 = true === hasItem;
      }
      tmp80 = tmp81;
    }
    tmp79 = tmp80;
  }
  const tmp84 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp79);
  let tmp85 = null == stateFromStores2 && first !== projectId;
  if (!tmp85) {
    tmp85 = true === preview_ready && null != previewAppId && isResolving;
    const tmp86 = true === preview_ready && null != previewAppId && isResolving;
  }
  closure_26 = tmp88;
  const tmpResult47 = tmp(tmp2[38]);
  const conjureAgentNeedsPreview = tmpResult47.useConjureAgentNeedsPreview(projectId);
  const tmpResult48 = tmp(tmp2[39]);
  const conjureMoveSettlingState = tmpResult48.useConjureMoveSettlingState(projectId);
  let tmp91 = tmp4(tmp2[33])(stateFromStores, stateFromStores2, activeMode);
  closure_27 = tmp91;
  let hasItem1 = tmp84 && tmp58;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp91;
  }
  canAnnotate = tmp93;
  if (hasItem1) {
    hasItem1 = tmp68 || tmp93 || conjureAgentNeedsPreview;
  }
  const tmp95 = hasItem1 && !tmp68;
  if (tmp95) {
    tmp69(true);
  }
  const modes2 = availability.modes;
  let hasItem2 = modes2.includes("frame");
  if (!hasItem2) {
    let hasItem3;
    if (stateFromStores != null) {
      const preview_supported_surfaces2 = stateFromStores.preview_supported_surfaces;
      if (preview_supported_surfaces2 != null) {
        hasItem3 = preview_supported_surfaces2.includes(tmp(tmp2[37]).ConjureSupportedSurface.OVERLAY);
      }
    }
    hasItem2 = true === hasItem3;
  }
  let obj5 = { installScope: install_scope, previewReady: tmp59, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[40]).previewBotInstallBlocksMode;
  tmp(tmp2[40]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  let result = previewBotInstallBlocksMode(activeMode, obj5);
  c29 = result;
  result1 = null != stateFromStores;
  if (result1) {
    let obj6 = { installScope: install_scope, previewReady: tmp59, publishState, hasFrame: hasItem2, usesPreviewApp: tmpResult51.usesPreviewApp(stateFromStores) };
    const previewBotReleasedForLiveApp = tmp(tmp2[40]).previewBotReleasedForLiveApp;
    tmp(tmp2[40]);
    tmpResult51 = tmp(tmp2[37]);
    result1 = previewBotReleasedForLiveApp(activeMode, obj6);
  }
  let usesPreviewAppResult = result && !result1 && !hasItem2 && null != stateFromStores;
  if (usesPreviewAppResult) {
    const tmpResult52 = tmp(tmp2[37]);
    usesPreviewAppResult = tmpResult52.usesPreviewApp(stateFromStores);
  }
  if (usesPreviewAppResult) {
    const supported_surfaces = stateFromStores.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    usesPreviewAppResult = num > 0;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = null == publishState;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = !stateFromStores5;
  }
  c31 = usesPreviewAppResult;
  const items22 = [tmp91, result, result1, onAddBot, isLoading, usesPreviewAppResult];
  const items23 = [result1, callback1];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c29) {
      tmp = null;
      if (!result1) {
        tmp = null;
        if (!c31) {
          tmp = { onAddBot, loading: isLoading || closure_27 };
          const obj = { onAddBot, loading: isLoading || closure_27 };
        }
      }
    }
    return tmp;
  }, items22);
  const memo1 = obj2.useMemo(() => {
    let tmp = null;
    if (result1) {
      tmp = { onOpenBotDm: callback1 };
      const obj = { onOpenBotDm: callback1 };
    }
    return tmp;
  }, items23);
  [tmp108, tmp109] = stateFromStores(obj2.useState(0), 2);
  stateFromStores(obj2.useState(0), 2);
  const items24 = [c24, !tmp84 && !tmp85 || tmp64, , , ];
  let tmp111 = tmp84;
  const useAnimatedStyle = tmp(tmp2[41]).useAnimatedStyle;
  tmp(tmp2[41]);
  if (tmp84) {
    tmp111 = "bot" === activeMode;
  }
  items24[2] = tmp111;
  items24[3] = tmp108;
  items24[4] = tmp9;
  [tmp112, tmp113, tmp114, tmp115, tmp116] = items24;
  class ConjureChatSceneTsx2 {
    constructor() {
      const tmp = guildId;
      if (!tmp) {
        let bound;
        const tmp2 = projectId;
        if (!tmp2) {
          const _Math = Math;
          bound = Math.max(closure_1_3.get(), navigation);
        }
        return { paddingBottom: bound };
      }
      bound = navigation;
    }
  }
  const items25 = [tmp113, tmp114, tmp115, tmp116];
  ConjureChatSceneTsx2.__closure = items25;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp112;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items26 = [ref, !tmp84 && !tmp85 || tmp64, tmp9, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp118, tmp119, tmp120, tmp121] = items26;
  const tmpResult54 = tmp(tmp2[41]);
  class ConjureChatSceneTsx3 {
    constructor() {
      let items;
      let num = 0;
      if (c0) {
        const _Math = Math;
        num = -Math.max(0, _undefined.get() - c2);
      }
      const obj = { transform: items };
      items = [{ translateY: num }];
      return obj;
    }
  }
  const items27 = [tmp119, tmp120, tmp121];
  ConjureChatSceneTsx3.__closure = items27;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp118;
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp38];
  const animatedStyle1 = tmpResult54.useAnimatedStyle(ConjureChatSceneTsx3);
  const memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views);
  }, items28);
  const items29 = [activeMode, frameSurface, appChannel, view];
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  const memo3 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items29);
  const first1 = availability.modes[0];
  let tmp126 = null != stateFromStores2;
  const callback2 = obj2.useCallback((mode) => {
    const obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items30);
  if (tmp126) {
    tmp126 = tmp59 !== tmp72;
  }
  if (tmp126) {
    let tmp127 = false === tmp72 && tmp59;
    if (tmp127) {
      tmp127 = null != first1 || tmp79;
    }
    if (tmp127) {
      if (null != first1) {
        setMode(first1);
      }
      tmp65(false);
    }
    tmp73(true === preview_ready);
  }
  [tmp133, c32] = stateFromStores(obj2.useState(top + tmp(tmp2[43]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  stateFromStores(obj2.useState(top + tmp(tmp2[43]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!(!tmp84 && !tmp85)) {
    sum = top + onAddBot;
  }
  let num2 = 0;
  const useSharedValue = tmp(tmp2[41]).useSharedValue;
  tmp(tmp2[41]);
  if (!tmp84 && !tmp85 || tmp64) {
    num2 = 1;
  }
  sharedValue = useSharedValue(num2);
  const items31 = [!tmp84 && !tmp85 || tmp64, sharedValue];
  const effect1 = obj2.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (closure_26) {
      num = 1;
    }
    const result = set(withSpring(num, springPresets.springStandard));
  }, items31);
  const callback4 = obj2.useCallback(() => {
    _undefined(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  callback5 = obj2.useCallback(() => _undefined(true), []);
  const items32 = [previewAppId];
  const callback6 = obj2.useCallback(() => _undefined(false), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      let obj = ConjurePreviewActionCreators;
      const result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        const obj = guildId(navigation[46]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items32);
  const items33 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[47])(previewAppId)) : undefined, items33);
  const tmp144 = tmp4(tmp2[48])(projectId, guildId);
  const tmp145 = tmp4(tmp2[49])(stateFromStores);
  canShare = tmp4(tmp2[50])(projectId).canShare;
  const items34 = [previewAppChannels];
  const tmpResult56 = tmp(tmp2[21]);
  stateFromStores6 = tmpResult56.useStateFromStores(items34, () => {
    const currentUser = previewAppChannels.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items35 = [tmp42];
  const items36 = [projectId, stateFromStores6];
  const tmpResult57 = tmp(tmp2[21]);
  stateFromStores7 = tmpResult57.useStateFromStores(items35, () => ConjureConnectionStore.isAccessRefused(projectId, stateFromStores6), items36);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items37 = [callback5, projectId, projectGuildId];
  callback7 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: view(ConjureSettingsSheetDefault, obj2), key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY };
    obj2 = { projectId, guildId: projectGuildId, isPreview: true, onOpenChat: callback5 };
    showActionSheet(obj);
  }, items37);
  const items38 = [guildId, navigation, tmp6];
  memo4 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        const obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[31]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        const obj = guildId(navigation[31]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items38);
  const items39 = [guildId, memo4, stateFromStores];
  callback8 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: view(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo4 };
      showActionSheet(obj);
    }
  }, items39);
  const items40 = [callback8, projectId];
  callback9 = obj2.useCallback(() => {
    const obj = { projectId, onMakeCopy: callback8 };
    return showConjureMoveProjectSheetDefault(obj);
  }, items40);
  const items41 = [projectId];
  callback10 = obj2.useCallback(() => {
    const obj = { projectId };
    return openConjureShareSheetDefault(obj);
  }, items41);
  const items42 = [projectId];
  callback11 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY, content: view(ConjureConnectToolSheetDefault, obj2) };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items42);
  closure_45 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp60(function*(arg0, value) {
    let Z4n6LX;
    let formatToPlainString;
    let intl2;
    let obj13;
    let obj15;
    let obj2;
    let obj7;
    closure_0 = arg0;
    let closure_1 = value;
    if (1 === c6) {
      if (arg0 === 1) {
        let c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else if (!ref.current) {
        ref.current = true;
        const obj6 = { text: intl2.string(projectId(navigation[58]).qqlUiW), icon: closure_0(navigation[59]).UndoIcon };
        const open = projectId(navigation[34]).open;
        const tmp40 = projectId(navigation[34]);
        intl2 = closure_0(navigation[57]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        let c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
        obj7 = closure_0(navigation[60]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[61]).presentError;
      const tmp23 = closure_0(navigation[61]);
      const intl = closure_0(navigation[57]).intl;
      presentError(intl.string(projectId(navigation[58])["PSdo+w"]));
      c5 = 0;
      ref.current = false;
      c7 = 3;
      const obj9 = { value: undefined, done: true };
      return obj9;
    } else {
      if (4 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          ref.current = false;
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c5 = 1;
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[59]).UndoIcon };
          const open2 = projectId(navigation[34]).open;
          const tmp73 = projectId(navigation[34]);
          const intl3 = closure_0(navigation[57]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[58]).Z4n6LX;
          obj15 = closure_0(navigation[62]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
            obj2 = closure_0(navigation[63]);
            return obj14;
          }
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        ref.current = false;
        c7 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        let closure_2 = value;
        if (null != closure_2) {
          const obj12 = closure_0(navigation[61]);
          obj12.presentError(closure_2);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield "JSON";
    closure_2 = tmp4;
    let tmp55 = closure_1;
    if (closure_1 === undefined) {
      tmp55 = null;
    }
    c1 = tmp55;
    return "formatToPlainString";
  });
  const items43 = [projectId];
  callback12 = useCallback(function() {
    return closure_0(...arguments);
  }, items43);
  const items44 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: view(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback12 };
    showActionSheet(obj);
  }, items44);
  const tmpResult58 = tmp(tmp2[65]);
  conjureDebugPaneEnabled = tmpResult58.useConjureDebugPaneEnabled();
  const tmpResult59 = tmp(tmp2[66]);
  isConjureMcpUiEnabled = tmpResult59.useIsConjureMcpUiEnabled("ConjureChatScene");
  const items45 = [navigation, projectId];
  callback14 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items45);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items46 = [frameSurface, customId];
  const memo5 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items46);
  const tmp161 = setAppChannel(tmp4(tmp2[68])(previewAppId, memo5));
  closure_52 = tmp161;
  const items47 = [previewAppId];
  callback15 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items47);
  const tmpResult60 = tmp(tmp2[70]);
  key = tmpResult60.useRoute().key;
  let tmp163;
  const tmpResult61 = tmp(tmp2[70]);
  if (tmpResult61.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp163 = onExit;
  }
  onExit = tmp163;
  const items48 = [tmp163, navigation];
  callback16 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items48);
  const items49 = [callback16, projectId];
  callback17 = obj2.useCallback(() => {
    authStore(projectId);
    callback16();
  }, items49);
  const items50 = [tmp20];
  const items51 = [projectId];
  const tmpResult62 = tmp(tmp2[21]);
  stateFromStores8 = tmpResult62.useStateFromStores(items50, () => ConjureProjectStore.isProjectDeleting(projectId), items51);
  const items52 = [stateFromStores8, callback17, projectId, tmp6, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores8;
    if (tmp) {
      let tmp5 = null;
      const tmp2 = isShowingProject;
      const tmp3 = projectId;
      if (closure_3) {
        tmp5 = navigation;
      }
      tmp = tmp2(tmp3, tmp5);
    }
    if (tmp) {
      callback17();
    }
  }, items52);
  let obj7 = {
    projectId,
    home: tmp169,
    isShowing() {
      let tmp3 = null;
      const tmp = isShowingProject;
      const tmp2 = projectId;
      if (closure_3) {
        tmp3 = navigation;
      }
      return tmp(tmp2, tmp3);
    },
    onBack: callback16,
    onClose: callback17
  };
  tmp169 = null;
  const tmp4Result = tmp4(tmp2[71]);
  if (!tmp6) {
    tmp169 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp172 };
  const modes3 = availability.modes;
  tmp172 = null;
  const tmp4Result9 = tmp4(tmp2[72]);
  if (modes3.includes("widget")) {
    tmp172 = null;
    if ("available" === availability.profileState) {
      tmp172 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result9(obj8);
  preview = tmp4Result1Result;
  const tmpResult63 = tmp(tmp2[73]);
  conjureRemoveTarget = tmpResult63.useConjureRemoveTarget(projectId);
  const tmpResult64 = tmp(tmp2[74]);
  const conjureAdminUnpublishLookup = tmpResult64.useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[51]);
    return obj.hideActionSheet(guildId(navigation[75]).CONJURE_CHAT_MORE_SHEET_KEY);
  }, []);
  const tmp177 = null != stateFromStores && tmp4(tmp2[76])(stateFromStores, tmp145, tmp44);
  closure_61 = tmp177;
  const items53 = [stateFromStores7, tmp177, canShare, conjureDebugPaneEnabled, tmp93, callback11, callback14, callback13, callback9, callback8, callback7, callback10, callback15, isConjureMcpUiEnabled, tmp161, tmp4Result1Result, stateFromStores, conjureRemoveTarget];
  const callback18 = obj2.useCallback(() => {
    let obj2;
    let tmp12;
    let tmp14;
    let tmp2;
    let tmp20;
    let tmp22;
    let tmp4;
    let tmp6;
    let tmp9;
    if (null != stateFromStores) {
      const obj = { key: ConjureChatMoreSheet.CONJURE_CHAT_MORE_SHEET_KEY, content: tmp20(tmp22, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, removeTarget: conjureRemoveTarget, canAnnotate, onOpenSettings: tmp2, onShare: tmp4, onRefresh: tmp6, onHistory: callback13, onMakeCopy: tmp9, onMove: callback9, onDebug: tmp12, onConnectTool: tmp14, preview };
      tmp2 = undefined;
      tmp20 = closure_18;
      tmp22 = ConjureChatMoreSheetDefault;
      if (!stateFromStores7) {
        tmp2 = callback7;
      }
      tmp4 = undefined;
      if (canShare) {
        tmp4 = callback10;
      }
      tmp6 = undefined;
      if (closure_52) {
        tmp6 = callback15;
      }
      tmp9 = undefined;
      if (closure_61) {
        tmp9 = callback8;
      }
      tmp12 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp12 = callback14;
      }
      tmp14 = undefined;
      if (isConjureMcpUiEnabled) {
        tmp14 = callback11;
      }
      showActionSheet(obj);
    }
  }, items53);
  let tmp180Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[57]).intl;
    if (!projectExists) {
      if (!tmp25) {
        let uk6jhJ;
        if (tmp54 !== projectId) {
          uk6jhJ = tmp4(tmp2[58]).G1WwgK;
        }
        tmp180Result = tmp180(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[58]).uk6jhJ;
  }
  closure_62 = tmp181;
  const items54 = [tmp163, tmp64 && !(!tmp84 && !tmp85)];
  let obj9 = { onLayout: callback3, children: items55 };
  let obj10 = {
    onBackPress: obj2.useCallback(() => {
      let flag;
      const tmp = closure_62;
      if (tmp) {
        _undefined(false);
        flag = true;
      } else {
        flag = null != onExit;
        if (flag) {
          tmp2();
          flag = true;
        }
      }
      return flag;
    }, items54)
  };
  items55 = [view(closure_27, obj10), ];
  let obj11 = { onClose: callback16, title: view(tmp4Result11, { project: tmp187, title: tmp180Result, onPressIcon: callback7 }), actions: tmp182Result };
  tmp187 = null;
  const tmp4Result10 = tmp4(tmp2[43]);
  tmp4Result11 = tmp4(tmp2[77]);
  if (projectExists) {
    tmp187 = null;
    if (!stateFromStores7) {
      tmp187 = stateFromStores;
    }
  }
  tmp182Result = null;
  if (projectExists) {
    if (projectExists) {
      if (!stateFromStores7) {
        let tmp184Result8;
        if (null == tmp44) {
          tmp184Result8 = null;
        }
        const items56 = [tmp184Result8, ];
        let tmp184Result = null;
        if (null == tmp44) {
          let obj12 = { projectId, button: tmp144 };
          tmp184Result = tmp184(tmp4(tmp2[80]), obj12);
        }
        let obj13 = { children: items56 };
        items56[1] = tmp184Result;
        tmp182Result = tmp182(tmp189, obj13);
      }
    }
    let obj14 = { IconComponent: tmp(tmp2[79]).MoreHorizontalIcon, onPress: callback18, accessibilityLabel: intl2.string(tmp(tmp2[57]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[78]);
    intl2 = tmp(tmp2[57]).intl;
    tmp184Result8 = tmp184(tmp4Result12, obj14);
  }
  items55[1] = view(tmp4Result10, obj11);
  const tmp182Result3 = c20(isLoading, obj9);
  let tmp184Result9 = null;
  if (tmp4(tmp2[81])()) {
    tmp184Result9 = tmp184(tmp4(tmp2[82]), { absolute: true, mix: true });
  }
  const tmpResult65 = tmp(tmp2[70]);
  isFocused = tmpResult65.useIsFocused();
  const items57 = [views];
  const tmpResult66 = tmp(tmp2[21]);
  stateFromStores9 = tmpResult66.useStateFromStores(items57, () => "active" === views.getState(), []);
  const items58 = [stateFromStores9, isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores9;
      if (tmp2) {
        return unpackModuleId(projectId);
      }
    }
  }, items58);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_65 = tmp199;
  const items59 = [true === routeFocused && isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    if (closure_65) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[23]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items59);
  const items60 = [guildId, projectId, tmp6];
  const effect7 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[23]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items60);
  if (!projectExists) {
    if (tmp54 !== projectId) {
      if (!stateFromStores7) {
        obj15 = { style: tmp8.contentBare, children: items61 };
        items61 = [tmp184Result9, tmp182Result3, ];
        const obj16 = { style: items62, children: tmp184Result10 };
        items62 = [, ];
        ({ content: arr65[0], centered: arr65[1] } = tmp8);
        if (tmp25) {
          tmp184Result10 = tmp184(stateFromStores1, {});
        } else {
          const obj17 = { style: tmp8.listError, children: items63 };
          const obj18 = { variant: "heading-lg/semibold", color: "text-default", children: intl3.string(tmp4(tmp2[58]).G1WwgK) };
          const Text = tmp(tmp2[83]).Text;
          intl3 = tmp(tmp2[57]).intl;
          items63 = [view(Text, obj18), , ];
          const obj19 = { variant: "body-md/normal", color: "text-muted", children: intl4.string(tmp4(tmp2[58]).fINulo) };
          const Text2 = tmp(tmp2[83]).Text;
          intl4 = tmp(tmp2[57]).intl;
          items63[1] = view(Text2, obj19);
          const obj20 = {
            variant: "secondary",
            size: "sm",
            text: intl5.string(tmp4(tmp2[58])["WFJ/vb"]),
            onPress() {
                      let missingConjureProjectNow;
                      const obj = ConjureActionCreators;
                      if (closure_3) {
                        missingConjureProjectNow = obj.fetchMissingConjureProjectNow(projectId);
                      } else {
                        missingConjureProjectNow = obj.listGuildProjects(guildId);
                      }
                      return missingConjureProjectNow;
                    }
          };
          const Button = tmp(tmp2[84]).Button;
          intl5 = tmp(tmp2[57]).intl;
          items63[2] = view(Button, obj20);
          tmp184Result10 = tmp182(tmp183, obj17);
        }
        items61[2] = view(isLoading, obj16);
      }
      return c20(isLoading, obj15);
    }
  }
  if (null != tmp44) {
    if (!stateFromStores7) {
      if (projectExists) {
        obj21 = { style: tmp8.contentBare, children: items64 };
        items64 = [tmp184Result9, tmp182Result3, ];
        const obj22 = { style: items65, children: c20(isLoading, obj23) };
        items65 = [, ];
        ({ content: arr68[0], centered: arr68[1] } = tmp8);
        obj23 = { style: tmp8.externalAppPanel, children: items66 };
        const obj24 = { variant: "heading-lg/semibold", color: "text-default", children: tmp44.title };
        items66 = [view(tmp(tmp2[83]).Text, obj24), ];
        const obj25 = { variant: "body-md/normal", color: "text-muted", children: tmp44.body };
        items66[1] = view(tmp(tmp2[83]).Text, obj25);
        items64[2] = view(isLoading, obj22);
      }
      obj15 = obj21;
    }
  }
  if (!stateFromStores7) {
    let obj26;
    if (projectExists) {
      obj26 = { style: tmp8.contentBare, children: items67 };
      items67 = [tmp184Result9, , ];
      const obj27 = { style: items68, children: items69 };
      items68 = [tmp8.editor, animatedStyle];
      items69 = [tmp182Result3, , ];
      let tmp182Result4 = null;
      const View = tmp4(tmp2[41]).View;
      if (!(!tmp84 && !tmp85)) {
        let tmp184Result11 = null;
        const obj28 = { style: tmp8.stage, children: items71 };
        const obj29 = { style: tmp8.card, children: items70 };
        if (tmp85) {
          const obj30 = { style: tmp8.centered, children: view(stateFromStores1, {}) };
          tmp184Result11 = tmp184(tmp183, obj30);
        }
        items70 = [tmp184Result11, , ];
        let tmp184Result12 = null;
        if (hasItem1) {
          tmp184Result12 = null;
          if (null != previewAppId) {
            const obj31 = { style: hasItem1 && "frame" === activeMode ? tmp8.pane : tmp8.paneBackstage, pointerEvents: str7, accessibilityElementsHidden: !(hasItem1 && "frame" === activeMode), importantForAccessibility: str8, children: view(PreviewFrame, obj32) };
            str7 = "none";
            if (hasItem1 && "frame" === activeMode) {
              str7 = "auto";
            }
            str8 = "no-hide-descendants";
            if (hasItem1 && "frame" === activeMode) {
              str8 = "auto";
            }
            obj32 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: tmp208, moved: "settled" === conjureMoveSettlingState };
            tmp208 = tmp93;
            PreviewFrame = tmp(tmp2[85]).PreviewFrame;
            if (hasItem1 && "frame" === activeMode) {
              tmp208 = !tmp64;
            }
            tmp184Result12 = tmp184(tmp183, obj31);
          }
        }
        items70[1] = tmp184Result12;
        let tmp184Result13 = null;
        if (tmp84) {
          tmp184Result13 = null;
          if (null != previewAppId) {
            tmp184Result13 = null;
            if (!(hasItem1 && "frame" === activeMode)) {
              const obj33 = { style: tmp8.pane, children: view(tmp4Result13, obj34) };
              obj34 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp58, botInstall: memo, botLive: memo1, waitingForPreviewBot: tmp91, moveSettling: conjureMoveSettlingState };
              tmp4Result13 = tmp4(tmp2[85]);
              if (!tmp91) {
                tmp91 = usesPreviewAppResult;
              }
              tmp184Result13 = tmp184(tmp183, obj33);
            }
          }
        }
        items70[2] = tmp184Result13;
        items71 = [c20(isLoading, obj29), ];
        const obj35 = { projectId, hidden: tmp212, onOpenChat: callback5 };
        tmp212 = tmp88;
        const tmp4Result14 = tmp4(tmp2[86]);
        if (!(!tmp84 && !tmp85 || tmp64)) {
          tmp212 = !isFocused;
        }
        if (!tmp212) {
          tmp212 = !stateFromStores9;
        }
        items71[1] = view(tmp4Result14, obj35, projectId);
        tmp182Result4 = tmp182(tmp183, obj28);
      }
      items69[1] = tmp182Result4;
      let tmp184Result14 = null;
      if (!(!tmp84 && !tmp85)) {
        tmp184Result14 = null;
        if (tmp84) {
          tmp184Result14 = null;
          if (memo2.length > 1) {
            const obj36 = { targets: memo2, activeTarget: memo3, projectName, onSelect: callback2 };
            const tmp4Result15 = tmp4(tmp2[87]);
            if (projectName == null) {
              projectName = "";
            }
            tmp184Result14 = tmp184(tmp4Result15, obj36);
          }
        }
      }
      items69[2] = tmp184Result14;
      items67[1] = c20(View, obj27);
      const obj37 = { projectId, guildId: projectGuildId, progress: sharedValue, open: tmp64, docked: !tmp84 && !tmp85, top: sum, onOpen: callback5, onClose: callback6, onRestingHeightChange: tmp109, bar: view(tmp4(tmp2[89]), obj38), children: view(View2, obj39) };
      obj38 = { projectId, onOpenMenu: callback18, onOpenChat: callback4 };
      const tmp4Result16 = tmp4(tmp2[88]);
      obj39 = { style: items72, children: view(Provider, obj40) };
      items72 = [tmp8.chatPane, animatedStyle1];
      View2 = tmp4(tmp2[41]).View;
      obj40 = { value: tmp144.publishOptions, children: view(Provider2, obj41) };
      Provider = tmp(tmp2[90]).ConjurePublishActionContext.Provider;
      obj41 = { value: projectId, children: view(tmp4(tmp2[92]), obj42) };
      Provider2 = tmp(tmp2[91]).ConjureFileMentionProjectContext.Provider;
      obj42 = { projectId, transcriptTopInset: tmp12, onRestoreVersion: callback12, hidden: !(!tmp84 && !tmp85 || tmp64), composerRef: ref };
      items67[2] = view(tmp4Result16, obj37);
    }
    obj21 = obj26;
  }
  const obj43 = { style: tmp8.contentBare, children: items73 };
  items73 = [tmp184Result9, tmp182Result3, ];
  const obj44 = { style: items74, children: view(isLoading, obj45) };
  items74 = [, ];
  ({ content: arr77[0], centered: arr77[1] } = tmp8);
  obj45 = { style: tmp8.listError, children: view(Text3, obj46) };
  obj46 = { variant: "heading-lg/semibold", color: "text-default", children: intl6.string(tmp4(tmp2[58]).Y2sGrh) };
  Text3 = tmp(tmp2[83]).Text;
  intl6 = tmp(tmp2[57]).intl;
  items73[2] = view(isLoading, obj44);
  obj26 = obj43;
};
