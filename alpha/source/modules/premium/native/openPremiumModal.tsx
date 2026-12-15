// Module ID: 10323
// Function ID: 10324
// Name: openPremiumModal
// Dependencies: [5873, 10324, 2125, 2]
// Exports: default

// Module 10323 (openPremiumModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/premium/native/openPremiumModal.tsx");

export default function openPremiumModal(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(10324, dependencyMap.paths), merged, "PREMIUM_KEY", { presentation: "modal" });
};
