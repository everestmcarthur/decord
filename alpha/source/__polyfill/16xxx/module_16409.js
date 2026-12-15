// Module ID: 16409
// Function ID: 16410
// Dependencies: [16361, 16368]

// Module 16409
import _mod16361 from "module_16361" /* 16361 */;
import _mod16368 from "module_16368" /* 16368 */;

let closure_2 = _mod16361("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16368(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
