// Module ID: 19088
// Function ID: 19089
// Name: conjureServerProjectSidebar
// Dependencies: [32, 1234, 5577, 7981, 16264, 19089, 7982, 11564, 7998, 572, 5231, 11566, 1198, 2]
// Exports: dismissConjureServerProject, isConjureServerProjectDismissed, readConjureServerProjectRecentUntil, visitConjureServerProject

// Module 19088 (conjureServerProjectSidebar)
import DispatcherDefault from "Dispatcher" /* 572 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1198 */;
import conjureChatTurns from "conjureChatTurns" /* 7982 */;
import conjureUnread from "conjureUnread" /* 7998 */;
import ConjureTurnStart from "ConjureTurnStart" /* 11564 */;
import conjureRailActivity from "conjureRailActivity" /* 11566 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureServerProjectActivityStore from "ConjureServerProjectActivityStore" /* 16264 */;
import ConjureServerProjectVisitStore from "ConjureServerProjectVisitStore" /* 19089 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, projects;

let c8 = 1800000;
let items = [ConjureServerProjectActivityStore, ConjureServerProjectVisitStore, ConjureChatStore, ReadStateStore, UserSettingsProtoStore];
const result = size.fileFinishedImporting("modules/conjure/server_workspace/conjureServerProjectSidebar.tsx");

export const CONJURE_SERVER_PROJECT_RECENT_WINDOW_MS = 1800000;
export const CONJURE_SERVER_PROJECT_SIDEBAR_STORES = items;
export function isConjureServerProjectDismissed(id) {
  const conjure = UserSettingsProtoStore.settings.conjure;
  let sidebarDismissedAt;
  if (conjure != null) {
    if (conjure.projects[id] != null) {
      sidebarDismissedAt = tmp3.sidebarDismissedAt;
    }
  }
  let num = 0;
  if (null != sidebarDismissedAt) {
    const _Number = Number;
    num = Number(sidebarDismissedAt);
  }
  let tmp5 = null;
  if (num > 0) {
    tmp5 = num;
  }
  if (null != tmp5) {
    const obj3 = conjureUnread;
    if (!obj3.isConjureProjectUnread(id)) {
      const tmp18Result = conjureChatTurns;
      const findOpenTurnResult = tmp18Result.findOpenTurn(ConjureChatStore.getMessages(id));
      let conjureTurnStartedAtResult = null;
      if (null != findOpenTurnResult) {
        const tmp18Result2 = ConjureTurnStart;
        conjureTurnStartedAtResult = tmp18Result2.conjureTurnStartedAt(findOpenTurnResult);
      }
      const items = [conjureTurnStartedAtResult, ConjureServerProjectActivityStore.getTurnStartedAt(id)];
      const found = items.filter((item) => null != item);
      let applyResult = null;
      if (found.length > 0) {
        const _Math = Math;
        const items1 = [];
        HermesBuiltin.arraySpread(items1, found, 0);
        const _Math2 = Math;
        applyResult = HermesBuiltin.apply(max, items1, Math);
      }
      return null == applyResult || applyResult <= tmp5;
    }
  }
  return false;
}
export function readConjureServerProjectRecentUntil(id) {
  const visit = ConjureServerProjectVisitStore.getVisit(id);
  if (null == visit) {
    return null;
  } else {
    let tmp6;
    const conjure = UserSettingsProtoStore.settings.conjure;
    let sidebarDismissedAt;
    if (conjure != null) {
      if (conjure.projects[id] != null) {
        sidebarDismissedAt = tmp2.sidebarDismissedAt;
      }
    }
    let num2 = 0;
    if (null != sidebarDismissedAt) {
      const _Number = Number;
      num2 = Number(sidebarDismissedAt);
    }
    let tmp5 = null;
    if (num2 > 0) {
      tmp5 = num2;
    }
    if (null == tmp5) {
      let num3 = Infinity;
      if (null != visit.closedAt) {
        num3 = visit.closedAt + c8;
      }
      tmp6 = num3;
    } else {
      tmp6 = null;
    }
    return tmp6;
  }
}
export function visitConjureServerProject(projectId1, open) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_SERVER_PROJECT_VISIT", projectId: projectId1, open };
  obj.dispatch(obj2);
}
export function dismissConjureServerProject(id) {
  _require = id;
  let closure_1 = Date.now();
  let obj = require("conjureUnread");
  obj.ackConjureProject(id);
  const PreloadedUserSettingsActionCreators = require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync("conjure", async (projects) => {
    let tmp6;
    let tmp8;
    const entries = Object.entries(projects.projects);
    const tmp2 = entries[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let tmp5 = _slicedToArray(tmp3, 2);
      [tmp6, tmp8] = tmp5;
      let tmp9 = tmp8;
      let _Number = Number;
      let tmp7 = tmp6;
      let NumberResult = Number(tmp8.sidebarDismissedAt);
      let tmp12 = tmp6 === id;
      if (!tmp12) {
        tmp12 = NumberResult <= 0;
      }
      if (!tmp12) {
        tmp12 = closure_1 - NumberResult < c8;
      }
      if (!tmp12) {
        let obj = conjureRailActivity;
        if (null == obj.readConjureRailActivity(tmp7)) {
          if (tmp9.muted) {
            tmp9.sidebarDismissedAt = "0";
          } else {
            delete projects.projects[tmp6];
          }
        }
      }
      continue;
    }
    projects = projects.projects;
    const ConjureProjectSettings = preloaded_user_settings.ConjureProjectSettings;
    const create = ConjureProjectSettings.create;
    const obj2 = { sidebarDismissedAt: String(closure_1) };
    const merged = Object.assign(projects.projects[id]);
    projects[id] = create(obj2);
  }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION);
}
