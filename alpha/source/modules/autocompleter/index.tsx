// Module ID: 9101
// Function ID: 9102
// Dependencies: [2, 9102, 6694, 9111, 9112, 6697]

// Module 9101
import sortByMatchScoreDefault from "sortByMatchScore" /* 6697 */;
import AutocompleterDefault from "Autocompleter" /* 9102 */;
import AutocompleterConstants2 from "AutocompleterConstants" /* 9111 */;
import _modDef9112 from "module_9112" /* 9112 */;
import size from "module_2" /* 2 */;
import AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6694 */;

const result = size.fileFinishedImporting("modules/autocompleter/index.tsx");
for (const key10022 in AutocompleterConstants) {
  exports[key10022] = AutocompleterConstants[key10022];
  continue;
}

export default AutocompleterDefault;
export const createHeaderResult = AutocompleterConstants2.createHeaderResult;
export const findNextSelectedResult = _modDef9112;
export const sortByMatchScore = sortByMatchScoreDefault;
