// Module ID: 9798
// Function ID: 9799
// Name: QuestsEligibility
// Dependencies: [1631, 2]
// Exports: getIsEligibleForQuests

// Module 9798 (QuestsEligibility)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/quests/lib/QuestsEligibility.tsx");

export function getIsEligibleForQuests() {
  const obj = MetaQuestUtils;
  return !obj.isMetaQuest();
}
