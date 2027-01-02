// Module ID: 20135
// Function ID: 20136
// Name: useSmartSearchStatus
// Dependencies: [12629, 504, 12630, 12628, 2]
// Exports: useSmartSearchStatus

// Module 20135 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12628 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12630 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12629 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/intelligence_layer/search/useSmartSearchStatus.tsx");

export function useSmartSearchStatus(memo) {
  _require = memo;
  let obj = require("get initialized");
  const items = [SmartSearchResultsStore];
  const items1 = [memo];
  return obj.useStateFromStoresObject(items, () => {
    let NOT_QUALIFIED;
    if (null == memo) {
      NOT_QUALIFIED = SmartSearchTypes.SmartSearchStatus.NOT_QUALIFIED;
    } else {
      const obj = SmartSearchUtils;
      NOT_QUALIFIED = obj.getSmartSearchStatus(tmp, SmartSearchResultsStore);
    }
    return NOT_QUALIFIED;
  }, items1);
}
