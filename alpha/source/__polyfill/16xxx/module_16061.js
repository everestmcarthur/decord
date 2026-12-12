// Module ID: 16061
// Function ID: 16062
// Dependencies: [16050]

// Module 16061
import _mod16050 from "module_16050" /* 16050 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16050(arg0, arg2);
  const tmp = new _mod16050(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
