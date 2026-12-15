// Module ID: 16373
// Function ID: 16374
// Dependencies: [16364, 16374, 16372, 16375]

// Module 16373
import _mod16364 from "module_16364" /* 16364 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16374 from "module_16374" /* 16374 */;

let tmp;
const _mod16375 = tmp(16375);

export default _mod16364 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16374("Symbol");
  let tmpResultResult = _mod16372(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16375;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
