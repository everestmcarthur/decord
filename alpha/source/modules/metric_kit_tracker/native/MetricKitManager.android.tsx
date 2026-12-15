// Module ID: 20569
// Function ID: 20570
// Name: MetricKitManager
// Dependencies: [7684, 2]

// Module 20569 (MetricKitManager)
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7684 */;
import size from "module_2" /* 2 */;

class MetricKitManager extends AutomaticLifecycleManager {
  _initialize() {

  }
  _terminate() {

  }
}
const prototype = MetricKitManager.prototype;
const metricKitManager = new MetricKitManager();
const result = size.fileFinishedImporting("modules/metric_kit_tracker/native/MetricKitManager.android.tsx");

export default metricKitManager;
