// Module ID: 16390
// Function ID: 16391
// Dependencies: [16353, 16351, 16369, 16391, 16392]

// Module 16390
import _mod16351 from "module_16351" /* 16351 */;
import _mod16353 from "module_16353" /* 16353 */;
import _mod16369 from "module_16369" /* 16369 */;
import _mod16391 from "module_16391" /* 16391 */;

let closure_2 = _mod16353([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16351(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16369;
    let tmp14Result = tmp14(_mod16391, key10010);
    let tmp2 = !tmp14Result && tmp12(16369)(tmp, key10010);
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
    if (_mod16369(tmp, tmp7)) {
      let tmp5Result = tmp5(16392);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
