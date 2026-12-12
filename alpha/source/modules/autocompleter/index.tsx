// Module ID: 9030
// Function ID: 9031
// Dependencies: [2, 9031, 6629, 9040, 9041, 6632]

// Module 9030
import sortByMatchScoreDefault from "sortByMatchScore" /* 6632 */;
import AutocompleterDefault from "Autocompleter" /* 9031 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9040 */;
import _modDef9041 from "module_9041" /* 9041 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6629 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9041;
export const sortByMatchScore = sortByMatchScoreDefault;
