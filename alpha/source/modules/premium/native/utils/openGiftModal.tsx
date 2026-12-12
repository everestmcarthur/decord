// Module ID: 10477
// Function ID: 10478
// Name: utils/openGiftModal
// Dependencies: [5808, 10478, 2125, 2]
// Exports: openGiftModal

// Module 10477 (utils/openGiftModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/utils/openGiftModal.tsx");

export function openGiftModal(navigationParams) {
  navigationParams = navigationParams.navigationParams;
  const merged = Object.assign(navigationParams, Object.assign({ navigationParams: 0 }));
  const obj = ModalActionCreatorsDefault;
  obj.pushLazy(asyncRequire(10478, dependencyMap.paths), merged, "gift_modal_key", navigationParams);
}
