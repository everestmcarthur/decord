// Module ID: 19717
// Function ID: 19718
// Name: openConjurePublishReview
// Dependencies: [5552, 8006, 13082, 19718, 2]
// Exports: openConjurePublishChanges, openConjurePublishReview

// Module 19717 (openConjurePublishReview)
import conjurePublishReview from "conjurePublishReview" /* 13082 */;
import showConjurePublishSheetDefault from "showConjurePublishSheet" /* 19718 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/openConjurePublishReview.native.tsx");

export function openConjurePublishReview(projectId) {
  let entryPoint;
  let publishOptions;
  ({ publishOptions, entryPoint } = projectId);
  const project = ConjureProjectStore.getProject(projectId.projectId);
  const openAddToServer = publishOptions.platform.openAddToServer;
  if (null != openAddToServer) {
    let install_scope;
    if (project != null) {
      install_scope = project.install_scope;
    }
    if ("guild" === install_scope) {
      const obj = conjurePublishReview;
      if ("first_publish" === obj.conjurePublishReviewReason(project, tmp2, null)) {
        openAddToServer(entryPoint);
      }
    }
  }
  showConjurePublishSheetDefault(projectId);
}
export function openConjurePublishChanges(arg0) {
  return showConjurePublishSheetDefault(arg0, "changes");
}
