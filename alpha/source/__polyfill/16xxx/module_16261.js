// Module ID: 16261
// Function ID: 16262
// Dependencies: [16262, 16273, 16275, 16278, 16281, 16282]

// Module 16261
import _mod16262 from "module_16262" /* 16262 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16275 from "module_16275" /* 16275 */;
import _mod16278 from "module_16278" /* 16278 */;
import _mod16281 from "module_16281" /* 16281 */;
import _mod16282 from "module_16282" /* 16282 */;

let closure_3 = _mod16262("toPrimitive");

export default function(arg0, arg1) {
  if (_mod16273(arg0)) {
    if (!_mod16275(arg0)) {
      let str = arg1;
      const tmp4 = _mod16278(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16281(tmp4, arg0, str);
        if (_mod16273(tmp5)) {
          if (!_mod16275(tmp5)) {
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
        return _mod16282(arg0, str2);
      }
    }
  }
  return arg0;
};
