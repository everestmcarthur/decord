// Module ID: 16387
// Function ID: 16388
// Dependencies: [16353, 16374, 16388, 16398, 16399]

// Module 16387
import _mod16353 from "module_16353" /* 16353 */;
import _mod16374 from "module_16374" /* 16374 */;
import f2 from "f" /* 16388 */;
import _mod16398 from "module_16398" /* 16398 */;
import _mod16399 from "module_16399" /* 16399 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16398(arg0));
  const f = _mod16399.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16353([].concat);
_mod16374("Reflect", "ownKeys") || ownKeys;

export default _mod16374("Reflect", "ownKeys") || ownKeys;
