// Module ID: 19089
// Function ID: 19090
// Name: ConjureServerProjectVisitStore
// Dependencies: [504, 572, 2]

// Module 19089 (ConjureServerProjectVisitStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let set;

let map = new Map();
const Store = get_initializedDefault.Store;
class ConjureServerProjectVisitStore extends Store {
  getVisit(id) {
    let value = map.get(id);
    if (value == null) {
      value = null;
    }
    return value;
  }
}
const prototype = ConjureServerProjectVisitStore.prototype;
ConjureServerProjectVisitStore.displayName = "ConjureServerProjectVisitStore";
const obj = {
  CONJURE_SERVER_PROJECT_VISIT: function handleVisit(projectId) {
    projectId = projectId.projectId;
    const open = projectId.open;
    const timestamp = Date.now();
    if (open) {
      const obj2 = { openedAt: timestamp, closedAt: null };
      const result = obj.set(projectId, obj2);
      return true;
    } else {
      const value = obj.get(projectId);
      let flag = null != value && null == value.closedAt;
      if (flag) {
        const obj3 = { closedAt: timestamp };
        set = map.set;
        const merged = Object.assign(value);
        const result1 = set(projectId, obj3);
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    return map.delete(projectId.projectId);
  },
  LOGOUT: function handleLogout() {
    map = new Map();
  }
};
const conjureServerProjectVisitStore = new ConjureServerProjectVisitStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/server_workspace/ConjureServerProjectVisitStore.tsx");

export default conjureServerProjectVisitStore;
