// Module ID: 18021
// Function ID: 18022
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18022, 18023, 18024, 18025, 18026, 18027, 18028, 18029]

// Module 18021 (FRAME_BUDGET_MS)
import types from "types" /* 18022 */;
import startFrameMonitor from "startFrameMonitor" /* 18023 */;
import useMountTimerDefault from "useMountTimer" /* 18024 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18025 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18026 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18027 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18028 */;
import MountMeasureDefault from "MountMeasure" /* 18029 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/devtools/native/components/screens/performance/index.tsx");
for (const key10018 in types) {
  exports[key10018] = types[key10018];
  continue;
}
const startFrameMonitor_export = startFrameMonitor.startFrameMonitor;

export const FRAME_BUDGET_MS = startFrameMonitor.FRAME_BUDGET_MS;
export { startFrameMonitor_export as startFrameMonitor };
export const useMountTimer = useMountTimerDefault;
export const useFrameMonitor = useFrameMonitorDefault;
export const useBenchmarkResults = useBenchmarkResultsDefault;
export const BenchmarkResultsList = BenchmarkResultsListDefault;
export const ScrollBenchmark = ScrollBenchmarkDefault;
export const MountMeasure = MountMeasureDefault;
