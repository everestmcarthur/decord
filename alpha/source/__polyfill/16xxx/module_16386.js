// Module ID: 16386
// Function ID: 16387
// Dependencies: [16387, 16400, 16348, 16369]

// Module 16386
import _mod16369 from "module_16369" /* 16369 */;
import _mod16387 from "module_16387" /* 16387 */;
import defineProperty2 from "defineProperty2" /* 16400 */;


export default (arg0, arg1, arg2) => {
  let num;
  const arr = _mod16387(arg1);
  const f = defineProperty2.f;
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp2 = arr[num];
    let tmp3 = require;
    let tmp5 = _mod16369(arg0, tmp2);
    if (!tmp5) {
      let tmp7 = arg2 && tmp3(16369)(arg2, tmp2);
      tmp5 = tmp7;
    }
    if (!tmp5) {
      let fResult = f(arg0, tmp2, tmp(arg1, tmp2));
    }
  }
};
