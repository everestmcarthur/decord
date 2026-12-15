// Module ID: 16136
// Function ID: 16137
// Dependencies: [16119]

// Module 16136
import _mod16119 from "module_16119" /* 16119 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16119(arg0, arg2);
  const tmp = new _mod16119(arg1, arg2);
  const tmp2 = obj.compare(tmp) || obj.compareBuild(tmp);
  return tmp2;
};
