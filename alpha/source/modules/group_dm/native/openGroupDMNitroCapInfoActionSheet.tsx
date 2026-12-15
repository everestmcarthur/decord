// Module ID: 13269
// Function ID: 13270
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5735, 13270, 2125, 2]
// Exports: default

// Module 13269 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13270, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
