// Module ID: 15912
// Function ID: 15913
// Name: useStreamRequestActivities
// Dependencies: [19, 502, 5687, 7866, 8002, 9448, 504, 2]
// Exports: default, getStreamRequestActivities

// Module 15912 (useStreamRequestActivities)
import ActivityGamePlatforms from "ActivityGamePlatforms" /* 8002 */;
import isPlayingGameActivityDefault from "isPlayingGameActivity" /* 9448 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import PresenceStore from "PresenceStore" /* 5687 */;
import SelfPresenceStore from "SelfPresenceStore" /* 7866 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function isStreamRequestActivity(platform) {
  let tmp = isPlayingGameActivityDefault(platform);
  if (tmp) {
    let str;
    const has = set.has;
    if (platform != null) {
      str = platform.platform;
    }
    if (str == null) {
      str = "";
    }
    tmp = !has(str);
  }
  return tmp;
}
let items = [ActivityGamePlatforms.ActivityGamePlatforms.XBOX, ActivityGamePlatforms.ActivityGamePlatforms.PLAYSTATION_4, ActivityGamePlatforms.ActivityGamePlatforms.PLAYSTATION_5];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/request_to_stream/useStreamRequestActivities.tsx");

export default function useStreamRequestActivities(arg0, arg1) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  let closure_1 = arg1;
  const items = [SelfPresenceStore, PresenceStore, AuthenticationStore];
  const obj = require("get initialized");
  stateFromStores = obj.useStateFromStores(items, () => {
    let activities;
    if (AuthenticationStore.getId() === closure_0) {
      activities = SelfPresenceStore.getActivities();
    } else {
      activities = PresenceStore.getActivities(tmp, closure_1);
    }
    return activities;
  });
  const items1 = [stateFromStores];
  return react.useMemo(() => stateFromStores.filter(isStreamRequestActivity), items1);
};
export { isStreamRequestActivity };
export function getStreamRequestActivities(userId, guildId) {
  let activities;
  if (AuthenticationStore.getId() === userId) {
    activities = SelfPresenceStore.getActivities();
  } else {
    activities = PresenceStore.getActivities(userId, guildId);
  }
  return activities.filter(isStreamRequestActivity);
}
