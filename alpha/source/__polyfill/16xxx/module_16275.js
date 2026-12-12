// Module ID: 16275
// Function ID: 16276
// Dependencies: [16266, 16276, 16274, 16277]

// Module 16275
import _mod16266 from "module_16266" /* 16266 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16276 from "module_16276" /* 16276 */;

let tmp;
const _mod16277 = tmp(16277);

export default _mod16266 ? ((arg0) => typeof arg0 === "symbol") : ((arg0) => {
  const tmp3 = _mod16276("Symbol");
  let tmpResultResult = _mod16274(tmp3);
  if (tmpResultResult) {
    const tmpResult = _mod16277;
    tmpResultResult = tmpResult(tmp3.prototype, Object(arg0));
  }
  return tmpResultResult;
});
