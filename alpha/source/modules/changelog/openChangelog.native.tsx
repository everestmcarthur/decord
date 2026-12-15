// Module ID: 20462
// Function ID: 20463
// Name: openChangelog
// Dependencies: [5210, 5478, 5873, 17817, 2125, 2]
// Exports: openChangelog

// Module 20462 (openChangelog)
import asyncRequire from "asyncRequire" /* 2125 */;
import ChangelogConstants from "ChangelogConstants" /* 5210 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5478 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const CHANGELOG_MODAL_KEY = ChangelogConstants.CHANGELOG_MODAL_KEY;
const result = size.fileFinishedImporting("modules/changelog/openChangelog.native.tsx");

export function openChangelog() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = false;
  }
  let isModalOpenResult = !flag;
  if (isModalOpenResult) {
    const obj = NavigationRouteUtils;
    isModalOpenResult = obj.isModalOpen();
  }
  if (!isModalOpenResult) {
    const obj2 = ModalActionCreatorsDefault;
    obj2.pushLazy(asyncRequire(17817, dependencyMap.paths), {}, CHANGELOG_MODAL_KEY);
  }
}
