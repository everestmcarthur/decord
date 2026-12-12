// Module ID: 13457
// Function ID: 13458
// Name: useIsStricterMessageRequests
// Dependencies: [13418, 2]
// Exports: default

// Module 13457 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 13418 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
