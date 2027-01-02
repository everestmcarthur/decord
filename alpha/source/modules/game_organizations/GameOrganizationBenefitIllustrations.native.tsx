// Module ID: 13038
// Function ID: 13039
// Name: GameOrganizationBenefitIllustrations
// Dependencies: [13039, 13043, 13047, 2]

// Module 13038 (GameOrganizationBenefitIllustrations)
import GuildRolesAbstractUI from "GuildRolesAbstractUI" /* 13039 */;
import GuildChatAbstractUI from "GuildChatAbstractUI" /* 13043 */;
import GuildInviteAbstractUI from "GuildInviteAbstractUI" /* 13047 */;
import size from "module_2" /* 2 */;

const obj = { roles: GuildRolesAbstractUI.GuildRolesAbstractUI, chat: GuildChatAbstractUI.GuildChatAbstractUI, invites: GuildInviteAbstractUI.GuildInviteAbstractUI };
const result = size.fileFinishedImporting("modules/game_organizations/GameOrganizationBenefitIllustrations.native.tsx");

export const GAME_ORGANIZATION_BENEFIT_ILLUSTRATIONS = obj;
