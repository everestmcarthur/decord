// Module ID: 11565
// Function ID: 11566
// Name: useConjureHomeOwnProjects
// Dependencies: [7981, 5552, 504, 11566, 11563, 7982, 11564, 2]
// Exports: default, useConjureProjectsByActivity

// Module 11565 (useConjureHomeOwnProjects)
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 11563 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureHomeOwnProjects.tsx");

export default function useConjureHomeOwnProjects() {
  let ownedProjects;
  const f104149 = () => ownedProjects.getOwnedProjects();
  let obj = f104149(504);
  return obj.useStateFromStoresArray(f104149(11566).CONJURE_RAIL_ACTIVITY_STORES, () => {
    let messages;
    const sortConjureProjectsByActivity = conjureHomeProjectOrder.sortConjureProjectsByActivity;
    const arr = f104149();
    return sortConjureProjectsByActivity(arr.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      let tmpResult2;
      const obj = closure_1_0(closure_1_1[5]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id), priority: tmpResult2.readConjureProjectPriority(id.id) };
      conjureTurnStartedAtResult = null;
      obj2 = messages;
      if (null != findOpenTurnResult) {
        const tmpResult = closure_1_0(closure_1_1[6]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      tmpResult2 = closure_1_0(closure_1_1[3]);
      return obj3;
    }));
  }, []);
};
export function useConjureProjectsByActivity(getListedConjureProjects, items) {
  _require = getListedConjureProjects;
  if (items === undefined) {
    items = [];
  }
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(require("conjureRailActivity").CONJURE_RAIL_ACTIVITY_STORES, () => {
    let messages;
    const sortConjureProjectsByActivity = conjureHomeProjectOrder.sortConjureProjectsByActivity;
    const arr = f104149();
    return sortConjureProjectsByActivity(arr.map((id) => {
      let conjureTurnStartedAtResult;
      let obj2;
      let tmpResult2;
      const obj = closure_1_0(closure_1_1[5]);
      const findOpenTurnResult = obj.findOpenTurn(messages.getMessages(id.id));
      const obj3 = { project: id, turnStartedAt: conjureTurnStartedAtResult, finishedAt: obj2.getFinishedAt(id.id), priority: tmpResult2.readConjureProjectPriority(id.id) };
      conjureTurnStartedAtResult = null;
      obj2 = messages;
      if (null != findOpenTurnResult) {
        const tmpResult = closure_1_0(closure_1_1[6]);
        conjureTurnStartedAtResult = tmpResult.conjureTurnStartedAt(findOpenTurnResult);
      }
      tmpResult2 = closure_1_0(closure_1_1[3]);
      return obj3;
    }));
  }, items);
}
