// Module ID: 16304
// Function ID: 16305
// Dependencies: [16251, 16302, 16285]

// Module 16304
import _mod16251 from "module_16251" /* 16251 */;
import _mod16285 from "module_16285" /* 16285 */;
import defineProperty2 from "defineProperty2" /* 16302 */;


export default _mod16251 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16285(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
