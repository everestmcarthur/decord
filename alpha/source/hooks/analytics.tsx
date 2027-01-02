// Module ID: 11800
// Function ID: 11801
// Name: analytics
// Dependencies: [19, 1259, 2]
// Exports: useAnalyticsContext

// Module 11800 (analytics)
import AnalyticsUtils from "AnalyticsUtils" /* 1259 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("hooks/analytics.tsx");

export function useAnalyticsContext() {
  return react.useContext(AnalyticsUtils.AnalyticsContext);
}
