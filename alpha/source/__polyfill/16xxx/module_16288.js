// Module ID: 16288
// Function ID: 16289
// Dependencies: [16289, 16302, 16250, 16271]

// Module 16288
import _mod16271 from "module_16271" /* 16271 */;
import _mod16289 from "module_16289" /* 16289 */;
import defineProperty2 from "defineProperty2" /* 16302 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16289(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16271(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16271)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
