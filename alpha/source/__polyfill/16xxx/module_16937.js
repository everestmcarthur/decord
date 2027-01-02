// Module ID: 16937
// Function ID: 16938
// Dependencies: [16935]

// Module 16937
import _mod16935 from "module_16935" /* 16935 */;


export default (arg0, arg1) => {
  let tmp3;
  const tmp = _mod16935(arg0);
  if (tmp < 0) {
    tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
