// Module ID: 15417
// Function ID: 15418
// Name: removeCustomStatus
// Dependencies: [15415, 2]
// Exports: default

// Module 15417 (removeCustomStatus)
import setCustomStatusDefault from "setCustomStatus" /* 15415 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_status/utils/removeCustomStatus.tsx");

export default function removeCustomStatus() {
  setCustomStatusDefault({ text: "", emojiInfo: null, clearAfter: null });
};
