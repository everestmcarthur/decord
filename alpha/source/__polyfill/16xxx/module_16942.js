// Module ID: 16942
// Function ID: 16943
// Dependencies: [16889, 16940, 16923]

// Module 16942
import _mod16889 from "module_16889" /* 16889 */;
import _mod16923 from "module_16923" /* 16923 */;
import defineProperty2 from "defineProperty2" /* 16940 */;


export default _mod16889 ? ((arg0, arg1, arg2) => {
  const obj = defineProperty2;
  return obj.f(arg0, arg1, _mod16923(1, arg2));
}) : ((arg0, arg1, arg2) => {
  arg0[arg1] = arg2;
  return arg0;
});
