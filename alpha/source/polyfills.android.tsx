// Module ID: 16147
// Function ID: 16148
// Name: polyfills
// Dependencies: [16148, 16244, 2]

// Module 16147 (polyfills)
import Locale from "Locale" /* 16148 */;
import polyfillsNative from "polyfillsNative" /* 16244 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
