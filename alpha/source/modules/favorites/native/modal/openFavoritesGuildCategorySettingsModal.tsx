// Module ID: 18387
// Function ID: 18388
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5808, 18388, 2125, 2]
// Exports: default

// Module 18387 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18388, dependencyMap.paths), obj2);
};
