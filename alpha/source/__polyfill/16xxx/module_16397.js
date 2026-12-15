// Module ID: 16397
// Function ID: 16398
// Dependencies: [16395]

// Module 16397
import _mod16395 from "module_16395" /* 16395 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16395(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
