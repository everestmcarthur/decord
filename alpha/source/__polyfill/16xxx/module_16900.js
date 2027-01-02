// Module ID: 16900
// Function ID: 16901
// Dependencies: [16901, 16904, 16886, 16908, 16909, 16905]

// Module 16900
import _mod16886 from "module_16886" /* 16886 */;
import _mod16901 from "module_16901" /* 16901 */;
import _mod16905 from "module_16905" /* 16905 */;
import _mod16908 from "module_16908" /* 16908 */;
import _mod16909 from "module_16909" /* 16909 */;
import prop from "module_16904" /* 16904 */;

let tmp2;
let closure_2 = _mod16901("wks");
const _Symbol = _mod16886.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16886.Symbol;
  const tmp3 = _Symbol.for || _mod16886.Symbol;
} else {
  tmp2 = _Symbol && _mod16886.Symbol.withoutSetter || _mod16908;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16909(closure_2, arg0)) {
    if (_mod16905) {
      let tmp6;
      const tmpResult = _mod16909;
      if (tmpResult(_mod16886.Symbol, arg0)) {
        tmp6 = tmp(16886).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
