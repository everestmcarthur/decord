// Module ID: 19807
// Function ID: 19808
// Name: smartSearchViewabilityConfig
// Dependencies: [13402, 9182, 13429, 13423, 2]

// Module 19807 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9182 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13402 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13423 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13429 */;
import size from "module_2" /* 2 */;

const SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT = SmartSearchConstants.SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT;
const SearchListItemTypes = SearchConstants.SearchListItemTypes;
let obj = {
  viewabilityConfig: { viewAreaCoveragePercentThreshold: SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT, waitForInteraction: false },
  onViewableItemsChanged(viewableItems) {
    let constants;
    viewableItems = viewableItems.viewableItems;
    const someResult = viewableItems.some((item) => item.item.type === constants.SMART_SEARCH);
    const obj = SmartSearchAnalyticsManagerDefault;
    obj.setIsRowViewable(someResult, SearchSessionAnalyticsManagerDefault);
  }
};
const items = [obj];
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/smartSearchViewabilityConfig.tsx");

export const smartSearchViewabilityConfig = items;
