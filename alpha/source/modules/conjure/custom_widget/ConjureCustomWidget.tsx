// Module ID: 16541
// Function ID: 16542
// Name: ConjureCustomWidget
// Dependencies: [5262, 504, 1456, 7906, 2]
// Exports: useCanConjureCustomWidget

// Module 16541 (ConjureCustomWidget)
import ConjureUtils from "ConjureUtils" /* 7906 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/conjure/custom_widget/ConjureCustomWidget.tsx");

export function useCanConjureCustomWidget(ConjureCustomWidgetAddOption_str, arg1) {
  _require = ConjureCustomWidgetAddOption_str;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  const items = [GuildStore, ];
  const useStateFromStores = require("get initialized").useStateFromStores;
  require("get initialized");
  items[1] = require("ApexExperiment").ApexExperimentStore;
  const items1 = [ConjureCustomWidgetAddOption_str, flag];
  return useStateFromStores(items, () => {
    let result = flag;
    if (result) {
      const obj = ConjureUtils;
      result = obj.hasEligibleConjureGuild(GuildStore.getGuildsArray(), ConjureCustomWidgetAddOption_str);
    }
    return result;
  }, items1);
}
