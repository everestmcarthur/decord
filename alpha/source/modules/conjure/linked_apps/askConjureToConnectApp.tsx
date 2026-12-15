// Module ID: 19250
// Function ID: 19251
// Name: askConjureToConnectApp
// Dependencies: [19251, 1113, 4443, 2]
// Exports: default

// Module 19250 (askConjureToConnectApp)
import intl2 from "intl" /* 1113 */;
import _modDef4443 from "module_4443" /* 4443 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19251 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4443.Lzc5tO));
};
