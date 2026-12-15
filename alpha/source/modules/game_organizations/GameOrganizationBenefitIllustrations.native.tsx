// Module ID: 12451
// Function ID: 12452
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12452, 12456, 12460, 2]

// Module 12451 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12452 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12456 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12460 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
