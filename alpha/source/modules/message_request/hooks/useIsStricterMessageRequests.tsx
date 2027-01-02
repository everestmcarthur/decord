// Module ID: 14086
// Function ID: 14087
// Name: useIsStricterMessageRequests
// Dependencies: [14045, 2]
// Exports: default

// Module 14086 (useIsStricterMessageRequests)
import RegionalTeenUtils from "RegionalTeenUtils" /* 14045 */;
import size from "module_2" /* 2 */;

const set = new Set(["GB"]);
const result = size.fileFinishedImporting("modules/message_request/hooks/useIsStricterMessageRequests.tsx");

export default function useIsStricterMessageRequests() {
  const obj = RegionalTeenUtils;
  return obj.useIsTeenInCountrySet(set);
};
