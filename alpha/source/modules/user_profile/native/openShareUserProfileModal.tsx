// Module ID: 15768
// Function ID: 15769
// Name: openShareUserProfileModal
// Dependencies: [9024, 15769, 2125, 5808, 2]
// Exports: closeShareUserProfileModal, openShareUserProfileModal

// Module 15768 (openShareUserProfileModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import showSearchableDestinationListModalDefault from "showSearchableDestinationListModal" /* 9024 */;
import size from "module_2" /* 2 */;

let c3 = "share-user-profile-modal";
const result = size.fileFinishedImporting("modules/user_profile/native/openShareUserProfileModal.tsx");

export const SHARE_USER_PROFILE_MODAL_KEY = "share-user-profile-modal";
export function openShareUserProfileModal(arg0) {
  let initialSelectedDestinations;
  let userId;
  ({ userId, initialSelectedDestinations } = arg0);
  const tmp = showSearchableDestinationListModalDefault;
  tmp(asyncRequire(15769, dependencyMap.paths), { userId, initialSelectedDestinations }, c3);
}
export function closeShareUserProfileModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(c3);
}
