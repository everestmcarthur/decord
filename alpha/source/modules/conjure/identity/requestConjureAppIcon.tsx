// Module ID: 19086
// Function ID: 19087
// Name: requestConjureAppIcon
// Dependencies: [7862, 1113, 4381, 2]
// Exports: default

// Module 19086 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7862 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4381["hOg/Uu"]));
};
