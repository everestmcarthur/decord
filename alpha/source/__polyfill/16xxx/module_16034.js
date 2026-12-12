// Module ID: 16034
// Function ID: 16035
// Dependencies: [16020]

// Module 16034
import _mod16020 from "module_16020" /* 16020 */;


export default (arg0, arg1) => {
  const tmp = _mod16020(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
