// Module ID: 16027
// Function ID: 16028
// Dependencies: [16020]

// Module 16027
import _mod16020 from "module_16020" /* 16020 */;


export default (arg0, arg1) => {
  const tmp = _mod16020(arg0, arg1);
  let version = null;
  if (tmp) {
    version = tmp.version;
  }
  return version;
};
