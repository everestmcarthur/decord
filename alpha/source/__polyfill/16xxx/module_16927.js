// Module ID: 16927
// Function ID: 16928
// Dependencies: [16893, 16914, 16928, 16938, 16939]

// Module 16927
import _mod16893 from "module_16893" /* 16893 */;
import _mod16914 from "module_16914" /* 16914 */;
import f2 from "f" /* 16928 */;
import _mod16938 from "module_16938" /* 16938 */;
import _mod16939 from "module_16939" /* 16939 */;

function ownKeys(arg0) {
  const obj = f2;
  const fResult = obj.f(_mod16938(arg0));
  const f = _mod16939.f;
  let tmp2 = fResult;
  if (f) {
    tmp2 = closure_2(fResult, f(arg0));
  }
  return tmp2;
}
let closure_2 = _mod16893([].concat);
_mod16914("Reflect", "ownKeys") || ownKeys;

export default _mod16914("Reflect", "ownKeys") || ownKeys;
