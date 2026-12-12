// Module ID: 16311
// Function ID: 16312
// Dependencies: [16263, 16270]

// Module 16311
import _mod16263 from "module_16263" /* 16263 */;
import _mod16270 from "module_16270" /* 16270 */;

let closure_2 = _mod16263("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16270(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
