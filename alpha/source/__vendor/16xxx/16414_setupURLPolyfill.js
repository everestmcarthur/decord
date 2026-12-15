// Module ID: 16414
// Function ID: 16415
// Name: setupURLPolyfill
// Dependencies: [16415, 16416, 16417, 16430]
// Exports: setupURLPolyfill

// Module 16414 (setupURLPolyfill)
import _modDef16416 from "module_16416" /* 16416 */;
import URL from "URL" /* 16417 */;
import _mod16430 from "module_16430" /* 16430 */;
import react_native from "react-native" /* 16415 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16430) {
  exports[key10020] = _mod16430[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16416.name + "@" + _modDef16416.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16430.URLSearchParams;
}
