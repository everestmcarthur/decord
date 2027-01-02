// Module ID: 19087
// Function ID: 19088
// Name: conjureStandaloneScenes
// Dependencies: [1071, 5256, 5543, 5544, 11291, 11048, 2]
// Exports: projectOpener, pushServerProjectScreen, takeServerProjectEntryPoint

// Module 19087 (conjureStandaloneScenes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11048 */;
import openConjureProject2 from "openConjureProject" /* 11291 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = { PROJECTS: "PROJECTS", CHAT: "CHAT", DEBUG: "DEBUG", ADD_TO_SERVER: "ADD_TO_SERVER" };
export function pushServerProjectScreen(guildId, id, project_list, arg3) {
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  const replace = obj.replace;
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  let tmp6 = true === replace;
  if (!tmp6) {
    let tmp7 = "project_list" === project_list;
    if (tmp7) {
      const coerceChannelRoute = NavigationRouteUtils.coerceChannelRoute;
      NavigationRouteUtils;
      const obj2 = RootNavigationRef;
      const rootNavigationRef = obj2.getRootNavigationRef();
      let currentRoute;
      if (rootNavigationRef != null) {
        currentRoute = rootNavigationRef.getCurrentRoute();
      }
      const coerceChannelRouteResult = coerceChannelRoute(currentRoute);
      let prop;
      if (coerceChannelRouteResult != null) {
        prop = coerceChannelRouteResult.params.conjureListFromChannels;
      }
      tmp7 = prop;
    }
    tmp6 = tmp7;
  }
  let obj3;
  const openConjureProject = openConjureProject2.openConjureProject;
  openConjureProject2;
  if (!tmp6) {
    obj3 = { navigationReplace: false };
  }
  openConjureProject(guildId, id, obj3);
}
export function takeServerProjectEntryPoint(guildId, projectId) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, projectId);
  const value = map.get(CHANNELResult);
  map.delete(CHANNELResult);
  return value;
}
export function projectOpener(guildId, arg1) {
  let closure_0 = guildId;
  let closure_1 = arg1;
  return (id, guildId) => {
    if (guildId === guildId) {
      closure_1(id);
    } else if (null == guildId) {
      openConjureHomeScreenDefault(id);
    } else {
      const obj = openConjureProject2;
      obj.openConjureProject(guildId, id);
    }
  };
}
