// Module ID: 16276
// Function ID: 16277
// Dependencies: [16274, 16248]

// Module 16276
import _mod16248 from "module_16248" /* 16248 */;
import _mod16274 from "module_16274" /* 16274 */;


export default function(arg0, arg1) {
  let tmp3;
  if (arguments.length < 2) {
    const tmp7 = _mod16248[arg0];
    let tmp8;
    if (_mod16274(tmp7)) {
      tmp8 = tmp7;
    }
    tmp3 = tmp8;
  } else {
    tmp3 = _mod16248[arg0];
    const tmp = require;
    if (tmp3) {
      tmp3 = tmp(16248)[arg0][arg1];
    }
  }
  return tmp3;
};
