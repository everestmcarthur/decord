// Module ID: 19315
// Function ID: 19316
// Name: canMakeConjureCopy
// Dependencies: [5486, 2]
// Exports: default

// Module 19315 (canMakeConjureCopy)
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import size from "module_2" /* 2 */;

const canRemixProject = ConjureProjectStore.canRemixProject;
const result = size.fileFinishedImporting("modules/conjure/remix/canMakeConjureCopy.tsx");

export default function canMakeConjureCopy(project, arg1, disabled) {
  let tmp = arg1;
  if (tmp) {
    tmp = null == disabled || disabled.disabled;
  }
  if (tmp) {
    tmp = canRemixProject(project);
  }
  return tmp;
};
