// Module ID: 16888
// Function ID: 16889
// Dependencies: [16889, 16891, 16898, 16921, 16909, 16923, 16919, 16924]

// Module 16888
import _mod16889 from "module_16889" /* 16889 */;
import _mod16891 from "module_16891" /* 16891 */;
import _mod16898 from "module_16898" /* 16898 */;
import _mod16909 from "module_16909" /* 16909 */;
import _mod16919 from "module_16919" /* 16919 */;
import _mod16921 from "module_16921" /* 16921 */;
import _mod16923 from "module_16923" /* 16923 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16924 */;

if (!_mod16889) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16891(arg0);
    const tmp4 = _mod16898(arg1);
    if (!_mod16921) {
      if (_mod16909(tmp3, tmp4)) {
        const tmpResult = _mod16923;
        const tmpResult2 = _mod16919;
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
