// Module ID: 14638
// Function ID: 14639
// Name: ConjureProjectGroupsActionCreators
// Dependencies: [572, 2]
// Exports: setConjureProjectGroupCollapsed

// Module 14638 (ConjureProjectGroupsActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/project_groups/ConjureProjectGroupsActionCreators.tsx");

export function setConjureProjectGroupCollapsed(key, collapsed) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_GROUP_COLLAPSE_SET", key, collapsed };
  obj.dispatch(obj2);
}
