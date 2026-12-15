// Module ID: 19750
// Function ID: 19751
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11044, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19750 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11044 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
