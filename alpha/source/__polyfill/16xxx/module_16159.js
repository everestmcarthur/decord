// Module ID: 16159
// Function ID: 16160
// Dependencies: [16148]

// Module 16159
import _mod16148 from "module_16148" /* 16148 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16148(arg0, arg2);
  const tmp = new _mod16148(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
