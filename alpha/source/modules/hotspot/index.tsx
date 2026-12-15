// Module ID: 7788
// Function ID: 7789
// Name: HotspotStore
// Dependencies: [7789, 2, 7790, 7791]

// Module 7788 (HotspotStore)
import HotspotActionCreators from "HotspotActionCreators" /* 7791 */;
import HotspotStore from "hotspot/HotspotStore" /* 7789 */;
import size from "module_2" /* 2 */;
import Constants from "Constants" /* 7790 */;

const result = size.fileFinishedImporting("modules/hotspot/index.tsx");
for (const key10022 in Constants) {
  exports[key10022] = Constants[key10022];
  continue;
}
for (const key10026 in HotspotActionCreators) {
  exports[key10026] = HotspotActionCreators[key10026];
  continue;
}

export { HotspotStore };
