// Module ID: 16028
// Function ID: 16029
// Dependencies: [16020]

// Module 16028
import _mod16020 from "module_16020" /* 16020 */;


export default (str, arg1) => {
  const tmp = _mod16020;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
