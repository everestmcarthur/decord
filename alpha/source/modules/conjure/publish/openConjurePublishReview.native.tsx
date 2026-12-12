// Module ID: 19075
// Function ID: 19076
// Name: openConjurePublishReview
// Dependencies: [19076, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19075 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19076 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
