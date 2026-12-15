// Module ID: 8073
// Function ID: 8074
// Name: useStateChannelIsLive
// Dependencies: [5159, 504, 2]
// Exports: default

// Module 8073 (useStateChannelIsLive)
import StageInstanceStore from "StageInstanceStore" /* 5159 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/stage_channels/useStateChannelIsLive.tsx");

export default function useStageChannelIsLive(arg0) {
  let closure_0;
  _require = arg0;
  const items = [StageInstanceStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => StageInstanceStore.isLive(closure_0), items1);
};
