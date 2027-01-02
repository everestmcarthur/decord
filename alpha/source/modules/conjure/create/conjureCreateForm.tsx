// Module ID: 11369
// Function ID: 11370
// Name: conjureCreateForm
// Dependencies: [2]
// Exports: isConjureEligibleGuild

// Module 11369 (conjureCreateForm)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureCreateForm.tsx");

export function isConjureEligibleGuild(conjureEligibleGuilds, guildId) {
  let closure_0 = guildId;
  return conjureEligibleGuilds.some((id) => id.id === guildId);
}
