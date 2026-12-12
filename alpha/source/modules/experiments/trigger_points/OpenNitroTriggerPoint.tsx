// Module ID: 14093
// Function ID: 14094
// Name: OpenNitroTriggerPoint
// Dependencies: [5660, 10307, 2]

// Module 14093 (OpenNitroTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5660 */;
import Helpers from "Helpers" /* 10307 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.OPEN_NITRO, { location: "open nitro tab/settings" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/OpenNitroTriggerPoint.tsx");

export const OpenNitroTriggerPoint = commonTriggerPointConfiguration;
