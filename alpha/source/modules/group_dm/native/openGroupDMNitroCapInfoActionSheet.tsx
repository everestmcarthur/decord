// Module ID: 13179
// Function ID: 13180
// Name: openGroupDMNitroCapInfoActionSheet
// Dependencies: [5670, 13180, 2125, 2]
// Exports: default

// Module 13179 (openGroupDMNitroCapInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/group_dm/native/openGroupDMNitroCapInfoActionSheet.tsx");

export default function openGroupDMNitroCapInfoActionSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(13180, dependencyMap.paths), "GroupDMNitroCapInfoActionSheet");
};
