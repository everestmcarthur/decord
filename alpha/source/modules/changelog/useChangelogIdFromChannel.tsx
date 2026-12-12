// Module ID: 13451
// Function ID: 13452
// Name: useChangelogIdFromChannel
// Dependencies: [6167, 504, 2]
// Exports: default

// Module 13451 (useChangelogIdFromChannel)
import MessageStore from "MessageStore" /* 6167 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/changelog/useChangelogIdFromChannel.tsx");

export default function useChangelogIdFromChannel(arg0) {
  let closure_0;
  _require = arg0;
  const items = [MessageStore];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => MessageStore.getLastMessage(closure_0));
  let changelogId;
  if (stateFromStores != null) {
    changelogId = stateFromStores.changelogId;
  }
  return changelogId;
};
