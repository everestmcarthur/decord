// Module ID: 19292
// Function ID: 19293
// Name: openConjureMovedProject
// Dependencies: [19293, 10935, 2024, 5735, 12475, 2]
// Exports: default

// Module 19292 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2024 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10935 */;
import openConjureProject from "openConjureProject" /* 12475 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19293 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/server_share/openConjureMovedProject.native.tsx");

export default function openConjureMovedProject(id, guildId) {
  const obj = conjureProjectLeaveRequests;
  const obj2 = { type: "moved", guildId };
  const conjureProjectLeave = obj.requestConjureProjectLeave(id.id, obj2);
  if (null != guildId) {
    const tmpResult = KeyboardManagerUtils;
    const result = tmpResult.dismissGlobalKeyboard();
    const obj4 = ActionSheetActionCreatorsDefault;
    obj4.hideAllActionSheets();
    const tmpResult2 = openConjureProject;
    tmpResult2.openConjureProject(guildId, id.id);
  } else {
    openConjureHomeScreenDefault(id.id);
  }
};
