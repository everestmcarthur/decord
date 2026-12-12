// Module ID: 16312
// Function ID: 16313
// Dependencies: [16255, 16252, 16251, 16313, 16272, 16301, 16286, 16254, 16281]

// Module 16312
import _mod16251 from "module_16251" /* 16251 */;
import _mod16252 from "module_16252" /* 16252 */;
import _mod16254 from "module_16254" /* 16254 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16272 from "module_16272" /* 16272 */;
import _mod16301 from "module_16301" /* 16301 */;

let closure_4 = _mod16255([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16272(arg0);
    const length = arguments.length;
    const f = _mod16301.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16254(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16313)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16313)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16251;
        if (tmp12) {
          tmp12 = !tmp10(16281)(tmp2, tmp5, tmp9);
        }
        if (!tmp12) {
          tmp[tmp9] = tmp5[tmp9];
        }
      }
    }
    return tmp;
  };
}

export default assign;
