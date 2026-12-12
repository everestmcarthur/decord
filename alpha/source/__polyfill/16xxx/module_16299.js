// Module ID: 16299
// Function ID: 16300
// Dependencies: [16297]

// Module 16299
import _mod16297 from "module_16297" /* 16297 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16297(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
