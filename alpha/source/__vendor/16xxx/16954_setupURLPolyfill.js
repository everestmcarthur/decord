// Module ID: 16954
// Function ID: 16955
// Name: setupURLPolyfill
// Dependencies: [16955, 16956, 16957, 16970]
// Exports: setupURLPolyfill

// Module 16954 (setupURLPolyfill)
import _modDef16956 from "module_16956" /* 16956 */;
import URL from "URL" /* 16957 */;
import _mod16970 from "module_16970" /* 16970 */;
import react_native from "react-native" /* 16955 */;

for (const key10016 in URL) {
  exports[key10016] = URL[key10016];
  continue;
}
for (const key10020 in _mod16970) {
  exports[key10020] = _mod16970[key10020];
  continue;
}

export function setupURLPolyfill() {
  globalThis.REACT_NATIVE_URL_POLYFILL = "" + _modDef16956.name + "@" + _modDef16956.version;
  globalThis.URL = URL.URL;
  globalThis.URLSearchParams = _mod16970.URLSearchParams;
}
