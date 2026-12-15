// Module ID: 12473
// Function ID: 12474
// Name: openConjureMakeYourOwn
// Dependencies: [12474, 12475, 10935, 2]
// Exports: default

// Module 12473 (openConjureMakeYourOwn)
import conjureMakeYourOwnServerIdDefault from "conjureMakeYourOwnServerId" /* 12474 */;
import openConjureProject from "openConjureProject" /* 12475 */;
import size from "module_2" /* 2 */;

let tmp;
const openConjureHomeScreenDefault = tmp(10935);
const result = size.fileFinishedImporting("modules/conjure/create/native/openConjureMakeYourOwn.tsx");

export default function openConjureMakeYourOwn(arg0) {
  const tmp3 = conjureMakeYourOwnServerIdDefault(arg0);
  if (null != tmp3) {
    const obj = openConjureProject;
    obj.openConjureProject(tmp3, undefined, { navigationReplace: false });
  } else {
    openConjureHomeScreenDefault();
  }
};
