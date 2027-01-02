// Module ID: 16940
// Function ID: 16941
// Name: defineProperty2
// Dependencies: [16889, 16941, 16938, 16898, 16921]

// Module 16940 (defineProperty2)
import _mod16889 from "module_16889" /* 16889 */;
import _mod16898 from "module_16898" /* 16898 */;
import _mod16921 from "module_16921" /* 16921 */;
import _mod16938 from "module_16938" /* 16938 */;
import _mod16941 from "module_16941" /* 16941 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16889) {
  if (_mod16941) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16938(fn);
      const tmp2 = _mod16898(arg1);
      _mod16938(value);
      let tmp4 = value;
      if (typeof fn === "function") {
        tmp4 = value;
        if ("prototype" === tmp2) {
          tmp4 = value;
          if ("value" in value) {
            tmp4 = value;
            if (writable in value) {
              tmp4 = value;
              if (!value[writable]) {
                const tmp7 = getOwnPropertyDescriptor(fn, tmp2);
                tmp4 = value;
                const tmp8 = tmp7 && tmp7[writable];
                if (tmp8) {
                  fn[tmp2] = value.value;
                  tmp4 = { configurable: configurable in value ? value[configurable] : tmp7[configurable], enumerable: enumerable in value ? value[enumerable] : tmp7[enumerable], writable: false };
                  const obj = { configurable: configurable in value ? value[configurable] : tmp7[configurable], enumerable: enumerable in value ? value[enumerable] : tmp7[enumerable], writable: false };
                }
              }
            }
          }
        }
      }
      return defineProperty(fn, tmp2, tmp4);
    };
  }
  defineProperty2 = defineProperty;
} else {
  defineProperty2 = function defineProperty(arg0, arg1, value) {
    _mod16938(arg0);
    const tmp2 = _mod16898(arg1);
    _mod16938(value);
    if (!_mod16921) {
      if (!("get" in value)) {
        if (!("set" in value)) {
          if ("value" in value) {
            arg0[tmp2] = value.value;
          }
          return arg0;
        }
      }
      const self = this;
      const self2 = this;
      const tmp6 = new TypeError("Accessors not supported");
      throw tmp6;
    } else {
      try {
        return defineProperty(arg0, tmp2, value);
      } catch (err) {
      }
    }
  };
}

export const f = defineProperty2;
