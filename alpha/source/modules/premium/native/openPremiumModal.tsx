// Module ID: 10251
// Function ID: 10252
// Name: openPremiumModal
// Dependencies: [5808, 10252, 2125, 2]
// Exports: default

// Module 10251 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10252, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
