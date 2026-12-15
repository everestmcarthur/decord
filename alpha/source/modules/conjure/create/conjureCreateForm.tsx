// Module ID: 19631
// Function ID: 19632
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 19631 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(tmpResult12, guildId) {
  let closure_0 = guildId;
  return tmpResult12.some((id) => id.id === guildId);
}
