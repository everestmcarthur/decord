// Module ID: 13862
// Function ID: 13863
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5835, 13863, 2128, 2]
// Exports: default

// Module 13862 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13863, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
