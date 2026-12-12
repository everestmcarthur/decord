// Module ID: 16289
// Function ID: 16290
// Dependencies: [16255, 16276, 16290, 16300, 16301]

// Module 16289
import _mod16255 from "module_16255" /* 16255 */;
import _mod16276 from "module_16276" /* 16276 */;
import f2 from "f" /* 16290 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16301 from "module_16301" /* 16301 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16300(arg0));
  const f = _mod16301.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16255([].concat);
_mod16276("Reflect", "ownKeys") || ownKeys;

export default _mod16276("Reflect", "ownKeys") || ownKeys;
