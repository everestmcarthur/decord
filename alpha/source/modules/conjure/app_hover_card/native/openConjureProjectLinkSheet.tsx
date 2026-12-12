// Module ID: 15146
// Function ID: 15147
// Name: openConjureProjectLinkSheet
// Dependencies: [5276, 5808, 15147, 2]
// Exports: default

// Module 15146 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15147 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5276 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureProjectLinkSheet.tsx");

export default function openConjureProjectLinkSheet(arg0, arg1) {
  const obj = ModalActionCreatorsDefault;
  obj.popAll();
  const tmp2 = openConjureAppProfileSheetDefault;
  let guildId = SelectedGuildStore.getGuildId();
  if (guildId == null) {
    guildId = null;
  }
  tmp2(arg0, guildId, arg1);
};
