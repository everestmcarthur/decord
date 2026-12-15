// Module ID: 16348
// Function ID: 16349
// Dependencies: [16349, 16351, 16358, 16381, 16369, 16383, 16379, 16384]

// Module 16348
import _mod16349 from "module_16349" /* 16349 */;
import _mod16351 from "module_16351" /* 16351 */;
import _mod16358 from "module_16358" /* 16358 */;
import _mod16369 from "module_16369" /* 16369 */;
import _mod16379 from "module_16379" /* 16379 */;
import _mod16381 from "module_16381" /* 16381 */;
import _mod16383 from "module_16383" /* 16383 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16384 */;

if (!_mod16349) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16351(arg0);
    const tmp4 = _mod16358(arg1);
    if (!_mod16381) {
      if (_mod16369(tmp3, tmp4)) {
        const tmpResult = _mod16383;
        const tmpResult2 = _mod16379;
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
