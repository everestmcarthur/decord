// Module ID: 17123
// Function ID: 17124
// Name: isPostMessageDisconnect
// Dependencies: [6084, 2]
// Exports: default

// Module 17123 (isPostMessageDisconnect)
import Constants from "Constants" /* 6084 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
