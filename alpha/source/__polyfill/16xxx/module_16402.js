// Module ID: 16402
// Function ID: 16403
// Dependencies: [16349, 16400, 16383]

// Module 16402
import _mod16349 from "module_16349" /* 16349 */;
import _mod16383 from "module_16383" /* 16383 */;
import defineProperty2 from "defineProperty2" /* 16400 */;


export default _mod16349 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16383(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
