// Module ID: 17208
// Function ID: 17209
// Name: QuestHomeOpenTriggerPoint
// Dependencies: [5660, 10307, 2]

// Module 17208 (QuestHomeOpenTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5660 */;
import Helpers from "Helpers" /* 10307 */;
import size from "module_2" /* 2 */;

const commonTriggerPointConfiguration = new Helpers.CommonTriggerPointConfiguration([], ExperimentConstants.CommonTriggerPoints.QUEST_HOME_OPEN, { location: "open quest home" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/QuestHomeOpenTriggerPoint.tsx");

export const QuestHomeOpenTriggerPoint = commonTriggerPointConfiguration;
