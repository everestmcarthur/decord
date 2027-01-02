// Module ID: 18973
// Function ID: 18974
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5974, 18974, 2128, 2]
// Exports: default

// Module 18973 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18974, dependencyMap.paths), obj2);
};
