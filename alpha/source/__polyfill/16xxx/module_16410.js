// Module ID: 16410
// Function ID: 16411
// Dependencies: [16353, 16350, 16349, 16411, 16370, 16399, 16384, 16352, 16379]

// Module 16410
import _mod16349 from "module_16349" /* 16349 */;
import _mod16350 from "module_16350" /* 16350 */;
import _mod16352 from "module_16352" /* 16352 */;
import _mod16353 from "module_16353" /* 16353 */;
import _mod16370 from "module_16370" /* 16370 */;
import _mod16399 from "module_16399" /* 16399 */;

let closure_4 = _mod16353([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16370(arg0);
    const length = arguments.length;
    const f = _mod16399.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16352(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16411)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16411)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16349;
        if (tmp12) {
          tmp12 = !tmp10(16379)(tmp2, tmp5, tmp9);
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
