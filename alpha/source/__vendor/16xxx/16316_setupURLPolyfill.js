// Module ID: 16316
// Function ID: 16317
// Name: setupURLPolyfill
// Dependencies: [16317, 16318, 16319, 16332]
// Exports: setupURLPolyfill

// Module 16316 (setupURLPolyfill)
import _modDef16318 from "module_16318" /* 16318 */;
import URL from "URL" /* 16319 */;
import _mod16332 from "module_16332" /* 16332 */;
import react_native from "react-native" /* 16317 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16332) {
  exports[key10020] = _mod16332[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16318.name + "@" + _modDef16318.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16332.URLSearchParams;
}
