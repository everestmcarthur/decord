// Module ID: 16250
// Function ID: 16251
// Dependencies: [16251, 16253, 16260, 16283, 16271, 16285, 16281, 16286]

// Module 16250
import _mod16251 from "module_16251" /* 16251 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16260 from "module_16260" /* 16260 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16281 from "module_16281" /* 16281 */;
import _mod16283 from "module_16283" /* 16283 */;
import _mod16285 from "module_16285" /* 16285 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16286 */;

if (!_mod16251) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16253(arg0);
    const tmp4 = _mod16260(arg1);
    if (!_mod16283) {
      if (_mod16271(tmp3, tmp4)) {
        const tmpResult = _mod16285;
        const tmpResult2 = _mod16281;
        return tmpResult(!tmpResult2(propertyIsEnumerable.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {
      }
    }
  };
}

export const f = getOwnPropertyDescriptor;
