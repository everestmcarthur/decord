// Module ID: 16667
// Function ID: 16668
// Dependencies: [16659]

// Module 16667
import _mod16659 from "module_16659" /* 16659 */;


export default (str, arg1) => {
  const tmp = _mod16659;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
