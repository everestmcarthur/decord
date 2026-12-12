// Module ID: 20320
// Function ID: 20321
// Name: VoiceCallTriggerPoint
// Dependencies: [5660, 10307, 20321, 19401, 20322, 20323, 14893, 2]

// Module 20320 (VoiceCallTriggerPoint)
import ExperimentConstants from "ExperimentConstants" /* 5660 */;
import Helpers from "Helpers" /* 10307 */;
import VoiceChannelBadgeExperiment from "VoiceChannelBadgeExperiment" /* 14893 */;
import HangoutWindowExperiment from "HangoutWindowExperiment" /* 19401 */;
import VoiceChannelHoistingExperiment from "VoiceChannelHoistingExperiment" /* 20321 */;
import PastVcActivityMessagesExperimentDefault from "PastVcActivityMessagesExperiment" /* 20322 */;
import VoiceCallTriggerPointExperimentDefault from "VoiceCallTriggerPointExperiment" /* 20323 */;
import size from "module_2" /* 2 */;

const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const CommonTriggerPointConfiguration = Helpers.CommonTriggerPointConfiguration;
const items = [VoiceChannelHoistingExperiment.VoiceChannelHoistingExperiment, HangoutWindowExperiment.HangoutWindowExperiment, PastVcActivityMessagesExperimentDefault, VoiceCallTriggerPointExperimentDefault, VoiceChannelBadgeExperiment.VoiceChannelBadgeExperiment];
const commonTriggerPointConfiguration = new CommonTriggerPointConfiguration(items, CommonTriggerPoints.VOICE_CALL, { location: "voice call initiated" });
const result = size.fileFinishedImporting("modules/experiments/trigger_points/VoiceCallTriggerPoint.tsx");

export const VoiceCallTriggerPoint = commonTriggerPointConfiguration;
