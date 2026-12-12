// Module ID: 15648
// Function ID: 15649
// Name: ConnectionOpenTriggerPoint
// Dependencies: [5660, 15649, 10307, 2]

// Module 15648 (ConnectionOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5660 */;
import Helpers from "Helpers" /* 10307 */;
import ContentInventoryExperiments from "ContentInventoryExperiments" /* 15649 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const items = [ContentInventoryExperiments.HotwheelsActivityFeedNvidiaExperiment];
const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration(items, CommonTriggerPoints.CONNECTION_OPEN, { location: "app open" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/ConnectionOpenTriggerPoint.tsx");

export const ConnectionOpenTriggerPoint = commonTriggerPointConfiguration;
