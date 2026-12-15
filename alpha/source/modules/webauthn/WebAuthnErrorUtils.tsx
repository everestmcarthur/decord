// Module ID: 5990
// Function ID: 5991
// Name: WebAuthnErrorUtils
// Dependencies: [5979, 2]
// Exports: isUnknownPasskeyError

// Module 5990 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5979 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
