// Module ID: 16374
// Function ID: 16375
// Dependencies: [16372, 16346]

// Module 16374
import _mod16346 from "module_16346" /* 16346 */;
import _mod16372 from "module_16372" /* 16372 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16346[arg0];
    let tmp8;
    if (_mod16372(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16346[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16346)[arg0][arg1];
    }
  }
  return tmp3;
};
