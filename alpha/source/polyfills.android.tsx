// Module ID: 16245
// Function ID: 16246
// Name: polyfills
// Dependencies: [16246, 16342, 2]

// Module 16245 (polyfills)
import Locale from "Locale" /* 16246 */;
import polyfillsNative from "polyfillsNative" /* 16342 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
