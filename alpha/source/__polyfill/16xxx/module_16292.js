// Module ID: 16292
// Function ID: 16293
// Dependencies: [16255, 16253, 16271, 16293, 16294]

// Module 16292
import _mod16253 from "module_16253" /* 16253 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16293 from "module_16293" /* 16293 */;

let closure_2 = _mod16255([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16253(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16271;
    let tmp14Result = tmp14(_mod16293, key10010);
    let tmp2 = !tmp14Result && tmp12(16271)(tmp, key10010);
    if (!tmp2) {
      continue;
    } else {
      let tmp4 = closure_2(items, key10010);
      continue;
    }
    continue;
  }
  for (let num = 0; arg1.length > num; num = num + 1) {
    let tmp5 = require;
    let tmp7 = arg1[num];
    if (_mod16271(tmp, tmp7)) {
      let tmp5Result = tmp5(16294);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
