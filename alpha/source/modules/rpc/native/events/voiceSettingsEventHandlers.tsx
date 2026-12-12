// Module ID: 16484
// Function ID: 16485
// Name: voiceSettingsEventHandlers
// Dependencies: [16485, 14346, 2]

// Module 16484 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14346 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16485 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
