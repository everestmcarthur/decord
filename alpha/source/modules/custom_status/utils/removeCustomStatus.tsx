// Module ID: 14907
// Function ID: 14908
// Name: removeCustomStatus
// Dependencies: [14905, 2]
// Exports: default

// Module 14907 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 14905 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
