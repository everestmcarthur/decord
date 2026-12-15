// Module ID: 19749
// Function ID: 19750
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6792, 6793, 19750, 6915, 2]

// Module 19749 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6793 */;
import combineMarkupRules from "combineMarkupRules" /* 6792 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19750 */;
import MarkupParser from "markup/MarkupParser" /* 6915 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
