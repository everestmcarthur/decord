// Module ID: 16466
// Function ID: 16467
// Name: isOnConsole
// Dependencies: [16359, 16434, 2]
// Exports: default

// Module 16466 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 16359 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 16434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
