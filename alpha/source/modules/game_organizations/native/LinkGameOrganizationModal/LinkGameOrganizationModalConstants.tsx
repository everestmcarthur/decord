// Module ID: 20927
// Function ID: 20928
// Name: LinkGameOrganizationModalConstants
// Dependencies: [20924, 5873, 2]
// Exports: closeLinkGameOrganizationModal

// Module 20927 (LinkGameOrganizationModalConstants)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20924 */;
import size from "module_2" /* 2 */;

let closure_2 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationModalConstants.tsx");

export const LinkGameOrganizationScenes = { SELECT_ORGANIZATION: "SELECT_ORGANIZATION", SELECT_CHANNELS: "SELECT_CHANNELS", REVIEW: "REVIEW", NO_ORGANIZATIONS: "NO_ORGANIZATIONS" };
export function closeLinkGameOrganizationModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(closure_2);
}
