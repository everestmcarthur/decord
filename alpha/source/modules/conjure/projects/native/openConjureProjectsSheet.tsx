// Module ID: 14624
// Function ID: 14625
// Name: openConjureProjectsSheet
// Dependencies: [5423, 14625, 10838, 5670, 14628, 2125, 2]
// Exports: default

// Module 14624 (openConjureProjectsSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10838 */;
import useConjureProjectGroups from "useConjureProjectGroups" /* 14625 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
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
  obj2.openLazy(asyncRequire(14628, dependencyMap.paths), "ConjureProjectsSheet");
};
