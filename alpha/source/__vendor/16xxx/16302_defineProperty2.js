// Module ID: 16302
// Function ID: 16303
// Name: defineProperty2
// Dependencies: [16251, 16303, 16300, 16260, 16283]

// Module 16302 (defineProperty2)
import _mod16251 from "module_16251" /* 16251 */;
import _mod16260 from "module_16260" /* 16260 */;
import _mod16283 from "module_16283" /* 16283 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16303 from "module_16303" /* 16303 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16251) {
  if (_mod16303) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16300(fn);
      const tmp2 = _mod16260(arg1);
      _mod16300(value);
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
    _mod16300(arg0);
    const tmp2 = _mod16260(arg1);
    _mod16300(value);
    if (!_mod16283) {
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
