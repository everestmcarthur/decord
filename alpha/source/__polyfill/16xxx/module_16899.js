// Module ID: 16899
// Function ID: 16900
// Dependencies: [16900, 16911, 16913, 16916, 16919, 16920]

// Module 16899
import _mod16900 from "module_16900" /* 16900 */;
import _mod16911 from "module_16911" /* 16911 */;
import _mod16913 from "module_16913" /* 16913 */;
import _mod16916 from "module_16916" /* 16916 */;
import _mod16919 from "module_16919" /* 16919 */;
import _mod16920 from "module_16920" /* 16920 */;

let closure_3 = _mod16900("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16911(arg0)) {
    if (!_mod16913(arg0)) {
      let str = arg1;
      const tmp4 = _mod16916(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16919(tmp4, arg0, str);
        if (_mod16911(tmp5)) {
          if (!_mod16913(tmp5)) {
            const self = this;
            const self2 = this;
            const tmp7 = new TypeError("Can't convert object to primitive value");
            throw tmp7;
          }
        }
        return tmp5;
      } else {
        let str2 = str;
        if (undefined === str) {
          str2 = "number";
        }
        return _mod16920(arg0, str2);
      }
    }
  }
  return arg0;
};
