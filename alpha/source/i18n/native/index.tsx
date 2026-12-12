// Module ID: 20252
// Function ID: 20253
// Dependencies: [2033, 20253, 2]

// Module 20252
import I18N from "I18N" /* 2033 */;
import updateRulesDefault from "updateRules" /* 20253 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
