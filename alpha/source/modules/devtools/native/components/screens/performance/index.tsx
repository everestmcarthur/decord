// Module ID: 17921
// Function ID: 17922
// Name: FRAME_BUDGET_MS
// Dependencies: [2, 17922, 17923, 17924, 17925, 17926, 17927, 17928, 17929]

// Module 17921 (FRAME_BUDGET_MS)
import types from "types" /* 17922 */;
import startFrameMonitor from "startFrameMonitor" /* 17923 */;
import useMountTimerDefault from "useMountTimer" /* 17924 */;
import useFrameMonitorDefault from "useFrameMonitor" /* 17925 */;
import useBenchmarkResultsDefault from "useBenchmarkResults" /* 17926 */;
import BenchmarkResultsListDefault from "BenchmarkResultsList" /* 17927 */;
import ScrollBenchmarkDefault from "ScrollBenchmark" /* 17928 */;
import MountMeasureDefault from "MountMeasure" /* 17929 */;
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
