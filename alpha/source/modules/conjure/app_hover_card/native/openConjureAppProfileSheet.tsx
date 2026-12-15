// Module ID: 15237
// Function ID: 15238
// Name: openConjureAppProfileSheet
// Dependencies: [5735, 15238, 2125, 2]
// Exports: default

// Module 15237 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, ticket };
  obj.openLazy(asyncRequire(15238, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
