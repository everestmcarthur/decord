// Module ID: 16542
// Function ID: 16543
// Name: SettingBlocklistStore
// Dependencies: [5830, 2]

// Module 16542 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5830 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
