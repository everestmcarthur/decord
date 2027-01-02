// Module ID: 13004
// Function ID: 13005
// Name: getGameOrganizationInviteAnalyticsProperties
// Dependencies: [2]
// Exports: default

// Module 13004 (getGameOrganizationInviteAnalyticsProperties)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_organization_invites/getGameOrganizationInviteAnalyticsProperties.tsx");

export default function getGameOrganizationInviteAnalyticsProperties(code, character_mode) {
  return { invite_code: code.code, application_id: code.application.id, game_organization_id: code.organization.id, linked_guild_id: code.guildId, character_mode };
};
