// Module ID: 20721
// Function ID: 20722
// Dependencies: [2036, 20722, 2]

// Module 20721
import I18N from "I18N" /* 2036 */;
import updateRulesDefault from "updateRules" /* 20722 */;
import size from "module_2" /* 2 */;

const updateRules = I18N.setUpdateRules(updateRulesDefault);
const result = size.fileFinishedImporting("i18n/native/index.tsx");
