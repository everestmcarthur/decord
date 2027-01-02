// Module ID: 16901
// Function ID: 16902
// Dependencies: [16902]

// Module 16901
import _mod16902 from "module_16902" /* 16902 */;


export default (arg0, arg1) => {
  let tmp3 = _mod16902[arg0];
  if (!tmp3) {
    let obj = arg1;
    const tmpResult = _mod16902;
    if (!arg1) {
      obj = {};
    }
    tmpResult[arg0] = obj;
    tmp3 = obj;
  }
  return tmp3;
};
