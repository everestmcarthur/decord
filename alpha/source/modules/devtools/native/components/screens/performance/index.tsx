// Module ID: 18508
// Function ID: 18509
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 18509, 18510, 18511, 18512, 18513, 18514, 18515, 18516]

// Module 18508 (FRAME_BUDGET_MS)
import types from "types" /* 18509 */;
import startFrameMonitor from "startFrameMonitor" /* 18510 */;
import useMountTimerDefault from "useMountTimer" /* 18511 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 18512 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 18513 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 18514 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 18515 */;
import MountMeasureDefault from "MountMeasure" /* 18516 */;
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
