// Module ID: 21000
// Function ID: 21001
// Name: SystemRulesUtils
// Dependencies: [2]
// Exports: isDefaultRuleId

// Module 21000 (SystemRulesUtils)
import size from "module_2" /* 2 */;

const set = new Set(["1030554520465440818", "1582570202103681206"]);
const result = size.fileFinishedImporting("modules/guild_automod/SystemRulesUtils.tsx");

export function isDefaultRuleId(id) {
  const hasItem = null != id && set.has(id);
  return hasItem;
}
