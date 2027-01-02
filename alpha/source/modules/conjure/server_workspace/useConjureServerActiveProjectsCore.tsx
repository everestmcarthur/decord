// Module ID: 19159
// Function ID: 19160
// Name: useConjureServerActiveProjectsCore
// Dependencies: [32, 19, 5552, 11565, 5554, 504, 15234, 19088, 2]
// Exports: default

// Module 19159 (useConjureServerActiveProjectsCore)
import conjureServerProject from "conjureServerProject" /* 5554 */;
import useConjureActiveProjectsDefault from "useConjureActiveProjects" /* 15234 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, set;

let react = react_mod;
let closure_6 = [];
const result = size.fileFinishedImporting("modules/conjure/server_workspace/useConjureServerActiveProjectsCore.tsx");

export default function useConjureServerActiveProjectsCore(arg0, arg1, arg2) {
  let closure_0;
  let closure_1;
  let closure_2;
  let closure_4;
  let stateFromStoresArray1;
  _require = arg0;
  dependencyMap = arg2;
  let obj = require("useConjureHomeOwnProjects");
  const items = [arg1, arg0];
  const conjureProjectsByActivity = obj.useConjureProjectsByActivity(() => {
    let conjureServerProjects;
    const tmp = closure_1;
    if (tmp) {
      const obj = conjureServerProject;
      conjureServerProjects = obj.getConjureServerProjects(closure_0);
    } else {
      conjureServerProjects = closure_6;
    }
    return conjureServerProjects;
  }, items);
  const items1 = [stateFromStoresArray1];
  const items2 = [conjureProjectsByActivity];
  const obj2 = require("get initialized");
  const stateFromStoresArray = obj2.useStateFromStoresArray(items1, () => {
    let railProject;
    return conjureProjectsByActivity.filter((item) => railProject.isRailProject(item));
  }, items2);
  const tmp3 = useConjureActiveProjectsDefault(stateFromStoresArray, arg2);
  react = tmp3;
  const items3 = [conjureProjectsByActivity];
  const obj3 = require("get initialized");
  stateFromStoresArray1 = obj3.useStateFromStoresArray(require("conjureServerProjectSidebar").CONJURE_SERVER_PROJECT_SIDEBAR_STORES, () => {
    const found = conjureProjectsByActivity.filter((id) => {
      const obj = closure_1_0(closure_1_2[7]);
      return obj.isConjureServerProjectDismissed(id.id);
    });
    return found.map((id) => id.id);
  }, items3);
  const items4 = [conjureProjectsByActivity];
  const obj4 = require("get initialized");
  const stateFromStoresArray2 = obj4.useStateFromStoresArray(require("conjureServerProjectSidebar").CONJURE_SERVER_PROJECT_SIDEBAR_STORES, () => conjureProjectsByActivity.map((id) => {
    const obj = closure_1_0(closure_1_2[7]);
    return obj.readConjureServerProjectRecentUntil(id.id);
  }), items4);
  let tmp5 = conjureProjectsByActivity(react.useState(Date.now), 2);
  const first = tmp5[0];
  importDefault = tmp5[1];
  const reduced = stateFromStoresArray2.reduce((acc, item) => {
    let tmp = acc;
    if (null != item) {
      tmp = acc;
      if (item > first) {
        tmp = acc;
        if (item < acc) {
          tmp = item;
        }
      }
    }
    return tmp;
  }, Infinity);
  const items5 = [reduced];
  const effect = react.useEffect(() => {
    if (reduced !== Infinity) {
      const _setTimeout = setTimeout;
      const _Date = Date;
      const timeout = setTimeout(() => closure_1_1(Date.now()), tmp - Date.now());
      return () => clearTimeout(closure_0);
    }
  }, items5);
  const items6 = [conjureProjectsByActivity, tmp3, stateFromStoresArray1, stateFromStoresArray2, first, arg2];
  return react.useMemo(() => {
    set = new Set(closure_4);
    const set1 = new Set(stateFromStoresArray1);
    return conjureProjectsByActivity.filter((id, index) => {
      if (id.id === closure_2) {
        return true;
      } else {
        let tmp5 = null != tmp3 && tmp3 > first;
        if (!tmp5) {
          const hasItem = set.has(id) && !set1.has(id.id);
          tmp5 = hasItem;
        }
        return tmp5;
      }
    });
  }, items6);
};
