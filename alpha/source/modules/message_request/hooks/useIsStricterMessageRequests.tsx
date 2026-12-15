// Module ID: 13545
// Function ID: 13546
// Name: useIsStricterMessageRequests
// Dependencies: [13506, 2]
// Exports: default

// Module 13545 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13506 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
