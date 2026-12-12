// Module ID: 15826
// Function ID: 15827
// Name: isOnConsole
// Dependencies: [15721, 15793, 2]
// Exports: default

// Module 15826 (isOnConsole)
import isOnXboxDefault from "isOnXbox" /* 15721 */;
import isOnPlayStationDefault from "isOnPlayStation" /* 15793 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/isOnConsole.tsx");

export default function isOnConsole(arg0) {
  const tmp3 = isOnXboxDefault(arg0) || isOnPlayStationDefault(arg0);
  return tmp3;
};
