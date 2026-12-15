// Module ID: 21243
// Function ID: 21244
// Name: externalFingerprint
// Dependencies: [502, 5943, 572, 2]
// Exports: default

// Module 21243 (externalFingerprint)
import DispatcherDefault from "Dispatcher" /* 572 */;
import _mod5943 from "module_5943" /* 5943 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/externalFingerprint.tsx");

export default function externalFingerprint(arg0) {
  if (!AuthenticationStore.isAuthenticated()) {
    const parse = _mod5943.parse;
    _mod5943;
    const obj = _mod5943;
    const fingerprint = parse(obj.extract(arg0)).fingerprint;
    if (null != fingerprint) {
      const obj3 = { type: "FINGERPRINT", fingerprint };
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
    }
  }
};
