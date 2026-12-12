// Module ID: 16038
// Function ID: 16039
// Dependencies: [16021]

// Module 16038
import _mod16021 from "module_16021" /* 16021 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16021(arg0, arg2);
  const tmp = new _mod16021(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
