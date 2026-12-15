// Module ID: 19324
// Function ID: 19325
// Name: openConjurePublishReview
// Dependencies: [19325, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19324 (openConjurePublishReview)
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19325 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(arg0) {
  showConjurePublishSheetDefault(arg0);
}
export function openConjurePublishChanges() {
  return Promise.resolve("not_listed");
}
