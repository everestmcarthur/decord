// Module ID: 16035
// Function ID: 16036
// Dependencies: [16021]

// Module 16035
import _mod16021 from "module_16021" /* 16021 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16021(arg0, arg2).compare;
  new _mod16021(arg0, arg2);
  const tmp2 = new _mod16021(arg1, arg2);
  return compare(tmp2);
};
