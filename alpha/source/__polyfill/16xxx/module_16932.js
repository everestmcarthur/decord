// Module ID: 16932
// Function ID: 16933
// Dependencies: [16891, 16933, 16937]

// Module 16932
import _mod16891 from "module_16891" /* 16891 */;
import _mod16933 from "module_16933" /* 16933 */;

let tmp;
const _mod16937 = tmp(16937);
const f115498 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16891(arg0);
  const tmp4 = _mod16933(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16937(arg2, tmp4);
    const tmp16 = c0;
    if (tmp16) {
      if (arg1 != arg1) {
        if (tmp4 > sum) {
          while (tmp3[+sum] == tmp3[+sum]) {
            sum = tmp7 + 1;
          }
          return true;
        }
      }
      return !c0 && -1;
    }
    let sum1 = sum;
    if (tmp4 > sum) {
      let num;
      while (true) {
        num = c0;
        if (c0) {
          if (tmp3[sum1] === arg1) {
            break;
          }
        }
        sum1 = sum1 + 1;
      }
      if (!num) {
        num = sum1;
      }
      if (!num) {
        num = 0;
      }
      return num;
    }
  }
};
let c0 = false;
const obj = { includes: f115498, indexOf: f115498 };

export default obj;
