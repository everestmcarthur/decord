// Module ID: 16582
// Function ID: 16583
// Name: voiceSettingsEventHandlers
// Dependencies: [16583, 14436, 2]

// Module 16582 (voiceSettingsEventHandlers)
import NativeRPCHelpers from "NativeRPCHelpers" /* 14436 */;
import VoiceSettingsEventsFactory from "VoiceSettingsEventsFactory" /* 16583 */;
import size from "module_2" /* 2 */;

const importDefaultResultResult = VoiceSettingsEventsFactory(NativeRPCHelpers.getDeprecatedVoiceSettings, NativeRPCHelpers.getVoiceSettings);
const result = size.fileFinishedImporting("modules/rpc/native/events/voiceSettingsEventHandlers.tsx");

export const voiceSettingsEventHandlers = importDefaultResultResult;
