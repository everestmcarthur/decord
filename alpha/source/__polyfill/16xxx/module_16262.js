// Module ID: 16262
// Function ID: 16263
// Dependencies: [16263, 16266, 16248, 16270, 16271, 16267]

// Module 16262
import _mod16248 from "module_16248" /* 16248 */;
import _mod16263 from "module_16263" /* 16263 */;
import _mod16267 from "module_16267" /* 16267 */;
import _mod16270 from "module_16270" /* 16270 */;
import _mod16271 from "module_16271" /* 16271 */;
import prop from "module_16266" /* 16266 */;

let tmp2;
let closure_2 = _mod16263("wks");
const _Symbol = _mod16248.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16248.Symbol;
  const tmp3 = _Symbol.for || _mod16248.Symbol;
} else {
  tmp2 = _Symbol && _mod16248.Symbol.withoutSetter || _mod16270;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16271(closure_2, arg0)) {
    if (_mod16267) {
      let tmp6;
      const tmpResult = _mod16271;
      if (tmpResult(_mod16248.Symbol, arg0)) {
        tmp6 = tmp(16248).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
