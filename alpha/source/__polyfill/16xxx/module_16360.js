// Module ID: 16360
// Function ID: 16361
// Dependencies: [16361, 16364, 16346, 16368, 16369, 16365]

// Module 16360
import _mod16346 from "module_16346" /* 16346 */;
import _mod16361 from "module_16361" /* 16361 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16369 from "module_16369" /* 16369 */;
import prop from "module_16364" /* 16364 */;

let tmp2;
let closure_2 = _mod16361("wks");
const _Symbol = _mod16346.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16346.Symbol;
  const tmp3 = _Symbol.for || _mod16346.Symbol;
} else {
  tmp2 = _Symbol && _mod16346.Symbol.withoutSetter || _mod16368;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16369(closure_2, arg0)) {
    if (_mod16365) {
      let tmp6;
      const tmpResult = _mod16369;
      if (tmpResult(_mod16346.Symbol, arg0)) {
        tmp6 = tmp(16346).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
