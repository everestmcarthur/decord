// Module ID: 19081
// Function ID: 19082
// Name: conjurePreviewPresenceDisplay
// Dependencies: [19, 502, 5787, 7976, 1392, 19079, 1071, 1114, 9573, 504, 11029, 5788, 2]
// Exports: getPreviewActivityButtonUrls, getPreviewActivityJoinSecret, getPreviewActivityPartyText, getPreviewActivitySummary, hasPreviewActivityJoin, useConjurePreviewPresences, useConjurePreviewTargetStatus

// Module 19081 (conjurePreviewPresenceDisplay)
import intl3 from "intl" /* 1114 */;
import hasFlagDefault from "hasFlag" /* 9573 */;
import conjureMessageAuthors from "conjureMessageAuthors" /* 11029 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import PresenceStore from "PresenceStore" /* 5787 */;
import SelfPresenceStore from "SelfPresenceStore" /* 7976 */;
import UserStore from "UserStore" /* 1392 */;
import ConjurePreviewPresenceStore from "ConjurePreviewPresenceStore" /* 19079 */;
import Constants from "Constants" /* 1071 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let c10;
let c9;
({ ActivityFlags: c9, StatusTypes: c10 } = Constants);
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/presence/conjurePreviewPresenceDisplay.tsx");

export function getPreviewActivitySummary(details) {
  let name;
  if (null != details.details) {
    if ("" !== details.details) {
      name = details.details;
    }
    return name;
  }
  if (null != details.state) {
    if ("" !== details.state) {
      name = details.state;
    }
  }
  name = details.name;
}
export function getPreviewActivityPartyText(activity) {
  const party = activity.party;
  size = undefined;
  if (party != null) {
    size = party.size;
  }
  let tmp2 = null;
  if (null != size) {
    tmp2 = null;
    if (size.length >= 2) {
      let formatToPlainStringResult;
      if (0 === size[1]) {
        const intl2 = intl3.intl;
        const obj2 = { count: size[0] };
        formatToPlainStringResult = intl2.formatToPlainString(intl3.t.IM4J4e, obj2);
      } else {
        const intl = intl3.intl;
        const obj = { count: null, max: null };
        [obj.count, obj.max] = size;
        formatToPlainStringResult = intl.formatToPlainString(intl3.t["u//9By"], obj);
      }
      tmp2 = formatToPlainStringResult;
    }
  }
  return tmp2;
}
export function getPreviewActivityJoinSecret(activity) {
  const secrets = activity.secrets;
  let join;
  if (secrets != null) {
    join = secrets.join;
  }
  let tmp2 = null;
  if (typeof join === "string") {
    tmp2 = null;
    if (join.length > 0) {
      tmp2 = join;
    }
  }
  return tmp2;
}
export function hasPreviewActivityJoin(activity) {
  const secrets = activity.secrets;
  let join;
  if (secrets != null) {
    join = secrets.join;
  }
  let tmp2 = null;
  if (typeof join === "string") {
    tmp2 = null;
    if (join.length > 0) {
      tmp2 = join;
    }
  }
  const tmp3 = null != tmp2 || hasFlagDefault(activity, constants.JOIN);
  return tmp3;
}
export function getPreviewActivityButtonUrls(activity) {
  let mapped;
  const metadata = activity.metadata;
  let button_urls;
  if (metadata != null) {
    button_urls = metadata.button_urls;
  }
  if (Array.isArray(button_urls)) {
    mapped = button_urls.map((item) => {
      let tmp;
      if (typeof item === "string") {
        tmp = item;
      }
      return tmp;
    });
  } else {
    mapped = [];
  }
  return mapped;
}
export function useConjurePreviewPresences(id, previewApplicationId) {
  let currentUser;
  let memo;
  let stateFromStores;
  let tmp9;
  _require = id;
  let closure_1 = previewApplicationId;
  let obj = require("get initialized");
  let items = [memo];
  stateFromStores = obj.useStateFromStores(items, () => memo.getId());
  const items1 = [UserStore];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => currentUser.getCurrentUser());
  const items2 = [ConjurePreviewPresenceStore];
  const items3 = [previewApplicationId];
  const obj3 = require("get initialized");
  const stateFromStores2 = obj3.useStateFromStores(items2, () => ConjurePreviewPresenceStore.getLocalActivity(previewApplicationId), items3);
  const items4 = [ConjurePreviewPresenceStore];
  const items5 = [previewApplicationId];
  const obj4 = require("get initialized");
  const stateFromStores3 = obj4.useStateFromStores(items4, () => ConjurePreviewPresenceStore.getLocalUpdatedAt(previewApplicationId), items5);
  const items6 = [ConjurePreviewPresenceStore];
  const items7 = [id];
  const obj5 = require("get initialized");
  const stateFromStores4 = obj5.useStateFromStores(items6, () => ConjurePreviewPresenceStore.getRemoteEntries(id), items7);
  const items8 = [stateFromStores, stateFromStores4];
  memo = stateFromStores4.useMemo(() => stateFromStores4.filter((userId) => userId.userId !== stateFromStores), items8);
  const items9 = [memo];
  const effect = stateFromStores4.useEffect(() => {
    for (const item10005 of memo) {
      let obj = conjureMessageAuthors;
      let messageAuthor = obj.requestMessageAuthor(item10005.userId);
      continue;
    }
  }, items9);
  const items10 = [UserStore];
  const items11 = [memo];
  const obj6 = require("get initialized");
  const stateFromStoresArray = obj6.useStateFromStoresArray(items10, () => {
    let user;
    return memo.map((userId) => user.getUser(userId.userId));
  }, items11);
  const items12 = [memo, stateFromStoresArray];
  const memo1 = stateFromStores4.useMemo(() => {
    const items = [];
    let num = 0;
    if (0 < memo.length) {
      do {
        let tmp2 = stateFromStoresArray[num];
        if (null != tmp2) {
          let obj = { userId: memo[num].userId, user: tmp2, activity: memo[num].activity };
          let arr = items.push(obj);
        }
        num = num + 1;
      } while (num < memo.length);
    }
    return items;
  }, items12);
  const obj7 = { currentUser: stateFromStores1, localActivity: stateFromStores2, localUpdatedAt: stateFromStores3, collaborators: memo1, hasAny: tmp9 };
  tmp9 = null != stateFromStores2;
  if (!tmp9) {
    let num = 0;
    tmp9 = memo1.length > 0;
  }
  return obj7;
}
export function useConjurePreviewTargetStatus(id, arg1, guild_id) {
  _require = id;
  let closure_1 = arg1;
  dependencyMap = guild_id;
  const items = [SelfPresenceStore, PresenceStore];
  const items1 = [guild_id, arg1, id];
  const obj = require("get initialized");
  return obj.useStateFromStoresObject(items, () => {
    if (null == id) {
      return { status: null, streaming: false, isMobileOnline: false, isVROnline: false };
    } else {
      const tmp12 = closure_1;
      if (tmp12) {
        const status = SelfPresenceStore.getStatus();
        const activities = SelfPresenceStore.getActivities();
        let tmp11 = null;
        const someResult = activities.some((type) => type.type === id(guild_id[11]).ActivityTypes.STREAMING);
        if (status !== constants.UNKNOWN) {
          tmp11 = status;
        }
        return { status: tmp11, streaming: someResult, isMobileOnline: false, isVROnline: false };
      } else {
        const status1 = PresenceStore.getStatus(tmp, guild_id);
        const activities1 = PresenceStore.getActivities(tmp, guild_id);
        let tmp6 = null;
        const someResult1 = activities1.some((type) => type.type === id(guild_id[11]).ActivityTypes.STREAMING);
        if (status1 !== constants.UNKNOWN) {
          tmp6 = status1;
        }
        const obj3 = { status: tmp6, streaming: someResult1, isMobileOnline: PresenceStore.isMobileOnline(id), isVROnline: PresenceStore.isVROnline(id) };
        return obj3;
      }
    }
  }, items1);
}
