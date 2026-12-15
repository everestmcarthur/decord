// Module ID: 20400
// Function ID: 20401
// Dependencies: [2033, 20401, 2]

// Module 20400
import I18N from "I18N" /* 2033 */;
import updateRulesDefault from "updateRules" /* 20401 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
