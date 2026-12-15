// Module ID: 16133
// Function ID: 16134
// Dependencies: [16119]

// Module 16133
import _mod16119 from "module_16119" /* 16119 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16119(arg0, arg2).compare;
  new _mod16119(arg0, arg2);
  const tmp2 = new _mod16119(arg1, arg2);
  return compare(tmp2);
};
