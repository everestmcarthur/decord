// Module ID: 16132
// Function ID: 16133
// Dependencies: [16118]

// Module 16132
import _mod16118 from "module_16118" /* 16118 */;


export default (arg0, arg1) => {
  const tmp = _mod16118(arg0, arg1);
  let prerelease = null;
  if (tmp) {
    prerelease = null;
    if (tmp.prerelease.length) {
      prerelease = tmp.prerelease;
    }
  }
  return prerelease;
};
