// Module ID: 19787
// Function ID: 19788
// Name: useSearchMessages
// Dependencies: [8376, 13415, 504, 13408, 2]
// Exports: useSearchMessages

// Module 19787 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13408 */;
import SearchMessageStore from "SearchMessageStore" /* 8376 */;
import SearchQueryStore from "SearchQueryStore" /* 13415 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/search/native/components/tabs/hooks/useSearchMessages.tsx");

export function useSearchMessages(searchContext, tab) {
  _require = searchContext;
  dependencyMap = tab;
  let obj = require("get initialized");
  const items = [SearchQueryStore, SearchMessageStore];
  const items1 = [searchContext, tab];
  return obj.useStateFromStores(items, () => {
    const searchResultsQuery = SearchQueryStore.getSearchResultsQuery(searchContext);
    const obj = SearchUtils;
    return SearchMessageStore.getMessages(obj.getSearchTabFetchId(searchContext, tab, searchResultsQuery));
  }, items1);
}
