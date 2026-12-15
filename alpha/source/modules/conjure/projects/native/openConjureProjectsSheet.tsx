// Module ID: 14716
// Function ID: 14717
// Name: openConjureProjectsSheet
// Dependencies: [5486, 14717, 10935, 5735, 14720, 2125, 2]
// Exports: default

// Module 14716 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10935 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14717 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5486 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/projects/native/openConjureProjectsSheet.tsx");

export default function openConjureProjectsSheet() {
  if ("success" === ConjureProjectStore.getOwnedProjectsFetchState()) {
    const obj = useConjureProjectGroups;
    if (0 === obj.getListedConjureProjects().length) {
      openConjureHomeScreenDefault();
    }
  }
  const obj2 = ActionSheetActionCreatorsDefault;
  obj2.openLazy(asyncRequire(14720, dependencyMap.paths), "ConjureProjectsSheet");
};
