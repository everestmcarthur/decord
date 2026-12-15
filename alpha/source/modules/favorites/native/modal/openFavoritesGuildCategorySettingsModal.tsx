// Module ID: 18498
// Function ID: 18499
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5873, 18499, 2125, 2]
// Exports: default

// Module 18498 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18499, dependencyMap.paths), obj2);
};
