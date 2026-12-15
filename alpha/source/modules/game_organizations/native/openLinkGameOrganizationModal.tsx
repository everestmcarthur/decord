// Module ID: 20925
// Function ID: 20926
// Name: openLinkGameOrganizationModal
// Dependencies: [20924, 5873, 20926, 2125, 2]
// Exports: default

// Module 20925 (openLinkGameOrganizationModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import GameOrganizationsConstants from "GameOrganizationsConstants" /* 20924 */;
import size from "module_2" /* 2 */;

let closure_3 = GameOrganizationsConstants.LINK_GAME_ORGANIZATION_MODAL_KEY;
const result = size.fileFinishedImporting("modules/game_organizations/native/openLinkGameOrganizationModal.tsx");

export default function openLinkGameOrganizationModal(arg0) {
  let error;
  let game;
  let gameOrganizations;
  ({ game, gameOrganizations, error } = arg0);
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(20926, dependencyMap.paths), { game, gameOrganizations, error }, closure_3);
};
