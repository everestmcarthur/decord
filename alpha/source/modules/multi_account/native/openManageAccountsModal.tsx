// Module ID: 18847
// Function ID: 18848
// Name: openManageAccountsModal
// Dependencies: [13501, 5735, 5873, 18848, 2125, 2]
// Exports: default

// Module 18847 (openManageAccountsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import Constants from "Constants" /* 13501 */;
import size from "module_2" /* 2 */;

const SWITCH_ACCOUNTS_MODAL_KEY = Constants.SWITCH_ACCOUNTS_MODAL_KEY;
const result = size.fileFinishedImporting("modules/multi_account/native/openManageAccountsModal.tsx");

export default function openManageAccountsModal(initialRouteName) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  const obj3 = { initialRouteName };
  obj2.pushLazy(asyncRequire(18848, dependencyMap.paths), obj3, SWITCH_ACCOUNTS_MODAL_KEY);
};
