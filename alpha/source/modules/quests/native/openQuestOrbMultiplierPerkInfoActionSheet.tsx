// Module ID: 17396
// Function ID: 17397
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5735, 17397, 2125, 2]
// Exports: default

// Module 17396 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17397, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
