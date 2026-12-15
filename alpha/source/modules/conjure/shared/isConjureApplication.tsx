// Module ID: 12346
// Function ID: 12347
// Name: isConjureApplication
// Dependencies: [2171, 5486, 2]
// Exports: default

// Module 12346 (isConjureApplication)
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/shared/isConjureApplication.tsx");

export default function isConjureApplication(applicationId) {
  const application = ApplicationStore.getApplication(applicationId);
  let conjureProjectId;
  if (application != null) {
    conjureProjectId = application.conjureProjectId;
  }
  const result = null != conjureProjectId || ConjureProjectStore.isConjureProjectApplication(applicationId);
  return result;
};
