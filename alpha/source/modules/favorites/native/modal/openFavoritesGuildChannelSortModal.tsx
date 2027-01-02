// Module ID: 19001
// Function ID: 19002
// Name: openFavoritesGuildChannelSortModal
// Dependencies: [5974, 19002, 2128, 2]
// Exports: closeFavoritesGuildChannelSortModal, default

// Module 19001 (openFavoritesGuildChannelSortModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const FavoritesGuildChannelSortModal = "FavoritesGuildChannelSortModal";
const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildChannelSortModal.tsx");

export default function openFavoritesGuildChannelSortModal() {
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(19002, dependencyMap.paths), undefined, FavoritesGuildChannelSortModal);
};
export function closeFavoritesGuildChannelSortModal() {
  const obj = ModalActionCreatorsDefault;
  obj.popWithKey(FavoritesGuildChannelSortModal);
}
