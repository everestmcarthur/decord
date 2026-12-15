// Module ID: 15924
// Function ID: 15925
// Name: isOnConsole
// Dependencies: [15819, 15891, 2]
// Exports: default

// Module 15924 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15819 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15891 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
