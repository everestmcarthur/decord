// Module ID: 16269
// Function ID: 16270
// Dependencies: [16248]

// Module 16269
import _mod16248 from "module_16248" /* 16248 */;

const tmp = _mod16248.navigator && _mod16248.navigator.userAgent;
let str = "";
if (tmp) {
  const _String = String;
  str = String(tmp);
}

export default str;
