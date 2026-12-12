// Module ID: 12044
// Function ID: 12045
// Name: ApplicationInteractionInfoUtils
// Dependencies: [6176, 2123, 2]
// Exports: canViewInteractionInfo, isPrimaryEntryPointCommandMessage

// Module 12044 (ApplicationInteractionInfoUtils)
import InteractionTypes from "InteractionTypes" /* 6176 */;
import size from "module_2" /* 2 */;

let tmp2;
const Server = tmp2(2123);
const result = size.fileFinishedImporting("modules/applications/ApplicationInteractionInfoUtils.tsx");

export function canViewInteractionInfo(message) {
  return null != message.interactionMetadata;
}
export function isPrimaryEntryPointCommandMessage(message) {
  const interactionMetadata = message.interactionMetadata;
  let type;
  if (interactionMetadata != null) {
    type = interactionMetadata.type;
  }
  let tmp4 = type === InteractionTypes.InteractionTypes.APPLICATION_COMMAND;
  if (tmp4) {
    const interactionMetadata2 = message.interactionMetadata;
    let command_type;
    if (interactionMetadata2 != null) {
      command_type = interactionMetadata2.command_type;
    }
    tmp4 = command_type === Server.ApplicationCommandType.PRIMARY_ENTRY_POINT;
  }
  return tmp4;
}
