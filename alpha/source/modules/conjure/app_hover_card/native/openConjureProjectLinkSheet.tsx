// Module ID: 15236
// Function ID: 15237
// Name: openConjureProjectLinkSheet
// Dependencies: [5339, 5873, 15237, 2]
// Exports: default

// Module 15236 (openConjureProjectLinkSheet)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import openConjureAppProfileSheetDefault from "openConjureAppProfileSheet" /* 15237 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5339 */;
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
