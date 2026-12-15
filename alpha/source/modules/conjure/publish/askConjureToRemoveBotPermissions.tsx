// Module ID: 19430
// Function ID: 19431
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7928, 1113, 4443, 7881, 2]
// Exports: default

// Module 19430 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7881 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7928 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4443.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
