// Module ID: 16949
// Function ID: 16950
// Dependencies: [16901, 16908]

// Module 16949
import _mod16901 from "module_16901" /* 16901 */;
import _mod16908 from "module_16908" /* 16908 */;

let closure_2 = _mod16901("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16908(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
