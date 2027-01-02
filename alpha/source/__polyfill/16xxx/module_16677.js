// Module ID: 16677
// Function ID: 16678
// Dependencies: [16660]

// Module 16677
import _mod16660 from "module_16660" /* 16660 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16660(arg0, arg2);
  const tmp = new _mod16660(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
