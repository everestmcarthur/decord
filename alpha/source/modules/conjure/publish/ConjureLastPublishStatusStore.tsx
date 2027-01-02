// Module ID: 8065
// Function ID: 8066
// Name: ConjureLastPublishStatusStore
// Dependencies: [8006, 504, 558, 8007, 572, 2]

// Module 8065 (ConjureLastPublishStatusStore)
import get_initializedDefault from "get initialized" /* 504 */;
import shallowEqual from "shallowEqual" /* 558 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import conjureViewsStatus from "conjureViewsStatus" /* 8007 */;
import size from "module_2" /* 2 */;

let closure_4;

const samePreviewBot = ConjurePublishStatusStore.samePreviewBot;
let obj = { statuses: [] };
const React3 = obj;
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjureLastPublishStatusStore extends PersistedStore {
  initialize(arg0) {
    let tmp = arg0;
    if (arg0 == null) {
      tmp = obj;
    }
    closure_4 = tmp;
  }
  getState() {
    return closure_4;
  }
  getPublishStatus(arg0) {
    let closure_0 = arg0;
    const statuses = closure_4.statuses;
    const found = statuses.find((projectId) => projectId.projectId === closure_0);
    let status;
    if (found != null) {
      status = found.status;
    }
    if (status == null) {
      status = null;
    }
    return status;
  }
}
const prototype = ConjureLastPublishStatusStore.prototype;
ConjureLastPublishStatusStore.displayName = "ConjureLastPublishStatusStore";
ConjureLastPublishStatusStore.persistKey = "ConjureLastPublishStatus";
let obj2 = {
  CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function handleProjectPublishStatusUpdate(projectId) {
    let items;
    let newUiUnpublished;
    let previewAppChannels;
    let publishState;
    let surface;
    projectId = projectId.projectId;
    ({ publishState, surface, previewAppChannels, newUiUnpublished } = projectId);
    if (newUiUnpublished === undefined) {
      newUiUnpublished = false;
    }
    let flag = projectId.safetyHold;
    if (flag === undefined) {
      flag = false;
    }
    let views = projectId.views;
    if (views === undefined) {
      views = null;
    }
    let previewBot = projectId.previewBot;
    if (previewBot === undefined) {
      previewBot = null;
    }
    const statuses = closure_4.statuses;
    const findIndexResult = statuses.findIndex((projectId) => projectId.projectId === projectId);
    let status;
    if (findIndexResult >= 0) {
      status = closure_4.statuses[findIndexResult].status;
    }
    let result = null != status && status.publishState === publishState && status.surface === surface;
    if (result) {
      obj = shallowEqual;
      result = obj.areArraysShallowEqual(status.previewAppChannels, previewAppChannels);
    }
    if (result) {
      let flag2 = status.newUiUnpublished;
      if (flag2 == null) {
        flag2 = false;
      }
      result = flag2 === newUiUnpublished;
    }
    if (result) {
      let flag3 = status.safetyHold;
      if (flag3 == null) {
        flag3 = false;
      }
      result = flag3 === flag;
    }
    if (result) {
      let views1 = status.views;
      const sameConjureViewsStatus = conjureViewsStatus.sameConjureViewsStatus;
      conjureViewsStatus;
      if (views1 == null) {
        views1 = null;
      }
      result = sameConjureViewsStatus(views1, views);
    }
    if (result) {
      let previewBot1 = status.previewBot;
      const tmp14 = samePreviewBot;
      if (previewBot1 == null) {
        previewBot1 = null;
      }
      result = tmp14(previewBot1, previewBot);
    }
    if (result) {
      if (findIndexResult === closure_4.statuses.length - 1) {
        return false;
      }
    }
    if (!result) {
      status = { publishState, surface, previewAppChannels, newUiUnpublished, safetyHold: flag, views, previewBot };
      const obj2 = { publishState, surface, previewAppChannels, newUiUnpublished, safetyHold: flag, views, previewBot };
    }
    const statuses1 = closure_4.statuses;
    const obj3 = { statuses: items.slice(-20) };
    items = [];
    items[HermesBuiltin.arraySpread(items, statuses1.filter((projectId) => projectId.projectId !== c0), 0)] = { projectId, status };
    closure_4 = obj3;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    let statuses1;
    projectId = projectId.projectId;
    const statuses = closure_4.statuses;
    if (statuses.some((projectId) => projectId.projectId === projectId)) {
      obj = { statuses: statuses1.filter((projectId) => projectId.projectId !== projectId) };
      statuses1 = closure_4.statuses;
      closure_4 = obj;
    } else {
      return false;
    }
  },
  LOGOUT: function handleLogout() {
    closure_4 = obj;
  }
};
const conjureLastPublishStatusStore = new ConjureLastPublishStatusStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/conjure/publish/ConjureLastPublishStatusStore.tsx");

export default conjureLastPublishStatusStore;
