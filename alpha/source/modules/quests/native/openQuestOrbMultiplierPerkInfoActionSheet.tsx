// Module ID: 17297
// Function ID: 17298
// Name: openQuestOrbMultiplierPerkInfoActionSheet
// Dependencies: [5670, 17298, 2125, 2]
// Exports: default

// Module 17297 (openQuestOrbMultiplierPerkInfoActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/native/openQuestOrbMultiplierPerkInfoActionSheet.tsx");

export default function openQuestOrbMultiplierPerkInfoActionSheet(multiplier, orbMultiplierEligibility) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { multiplier, orbMultiplierEligibility };
  obj.openLazy(asyncRequire(17298, dependencyMap.paths), "QuestOrbMultiplierPerkInfoActionSheet", obj2);
};
