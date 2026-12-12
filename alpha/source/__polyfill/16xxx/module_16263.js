// Module ID: 16263
// Function ID: 16264
// Dependencies: [16264]

// Module 16263
import _mod16264 from "module_16264" /* 16264 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16264[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16264;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
