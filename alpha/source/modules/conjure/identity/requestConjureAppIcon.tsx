// Module ID: 19331
// Function ID: 19332
// Name: requestConjureAppIcon
// Dependencies: [7928, 1113, 4443, 2]
// Exports: default

// Module 19331 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7928 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4443["hOg/Uu"]));
};
