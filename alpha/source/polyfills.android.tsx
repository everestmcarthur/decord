// Module ID: 16785
// Function ID: 16786
// Name: polyfills
// Dependencies: [16786, 16882, 2]

// Module 16785 (polyfills)
import Locale from "Locale" /* 16786 */;
import polyfillsNative from "polyfillsNative" /* 16882 */;
import size from "module_2" /* 2 */;

String.prototype.toLocaleLowerCase = function toLocaleLowerCase() {
  let str = "";
  if (0 !== this.length) {
    str = toLocaleLowerCase.call(tmp);
  }
  return str;
};
const result = size.fileFinishedImporting("polyfills.android.tsx");
