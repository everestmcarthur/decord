// Module ID: 20079
// Function ID: 20080
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11647, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 20079 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11647 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
