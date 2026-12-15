// Module ID: 16392
// Function ID: 16393
// Dependencies: [16351, 16393, 16397]

// Module 16392
import _mod16351 from "module_16351" /* 16351 */;
import _mod16393 from "module_16393" /* 16393 */;

let tmp;
const _mod16397 = tmp(16397);
const f112405 = (arg0, arg1, arg2) => {
  const tmp3 = _mod16351(arg0);
  const tmp4 = _mod16393(tmp3);
  if (0 === tmp4) {
    return !c0 && -1;
  } else {
    let sum = _mod16397(arg2, tmp4);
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
const obj = { includes: f112405, indexOf: f112405 };

export default obj;
