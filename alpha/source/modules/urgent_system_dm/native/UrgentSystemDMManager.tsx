// Module ID: 20954
// Function ID: 20955
// Name: UrgentSystemDMManager
// Dependencies: [20955, 5834, 1114, 20957, 2]

// Module 20954 (UrgentSystemDMManager)
import intl3 from "intl" /* 1114 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5834 */;
import UrgentSystemDMManagerBaseDefault from "UrgentSystemDMManagerBase" /* 20955 */;
import navigateToSystemDMDefault from "navigateToSystemDM" /* 20957 */;
import size from "module_2" /* 2 */;

const tmp2 = new UrgentSystemDMManagerBaseDefault(() => {
  let intl;
  let intl2;
  const obj = { title: intl.string(intl3.t.bAhz9l), body: intl2.string(intl3.t["7KjxW3"]), isDismissable: false, onConfirm: navigateToSystemDMDefault };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = intl3.intl;
  intl2 = intl3.intl;
  return show(obj);
});
const result = size.fileFinishedImporting("modules/urgent_system_dm/native/UrgentSystemDMManager.tsx");

export default tmp2;
