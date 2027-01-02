// Module ID: 17108
// Function ID: 17109
// Name: voiceSettingsEventHandlers
// Dependencies: [17109, 14940, 2]

// Module 17108 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14940 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 17109 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
