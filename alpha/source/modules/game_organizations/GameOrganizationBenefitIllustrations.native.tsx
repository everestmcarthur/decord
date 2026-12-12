// Module ID: 12369
// Function ID: 12370
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [12370, 12374, 12378, 2]

// Module 12369 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 12370 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 12374 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 12378 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
