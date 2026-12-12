// Module ID: 5925
// Function ID: 5926
// Name: WebAuthnErrorUtils
// Dependencies: [5914, 2]
// Exports: isUnknownPasskeyError

// Module 5925 (WebAuthnErrorUtils)
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 5914 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/webauthn/WebAuthnErrorUtils.tsx");

export function isUnknownPasskeyError(code) {
  const tmp = code instanceof V6OrEarlierAPIError.APIError && 60022 === code.code;
  return tmp;
}
