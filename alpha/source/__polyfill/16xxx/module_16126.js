// Module ID: 16126
// Function ID: 16127
// Dependencies: [16118]

// Module 16126
import _mod16118 from "module_16118" /* 16118 */;


export default (str, arg1) => {
  const tmp = _mod16118;
  str = str.trim();
  const tmpResult = tmp(str.replace(/^[=v]+/, ""), arg1);
  let version = null;
  if (tmpResult) {
    version = tmpResult.version;
  }
  return version;
};
