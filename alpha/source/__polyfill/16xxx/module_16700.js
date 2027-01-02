// Module ID: 16700
// Function ID: 16701
// Dependencies: [16689]

// Module 16700
import _mod16689 from "module_16689" /* 16689 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16689(arg0, arg2);
  const tmp = new _mod16689(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
