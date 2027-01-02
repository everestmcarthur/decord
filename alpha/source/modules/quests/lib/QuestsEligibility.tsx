// Module ID: 9925
// Function ID: 9926
// Name: QuestsEligibility
// Dependencies: [1634, 2]
// Exports: getIsEligibleForQuests

// Module 9925 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
