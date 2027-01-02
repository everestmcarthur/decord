// Module ID: 16930
// Function ID: 16931
// Dependencies: [16893, 16891, 16909, 16931, 16932]

// Module 16930
import _mod16891 from "module_16891" /* 16891 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16909 from "module_16909" /* 16909 */;
import _mod16931 from "module_16931" /* 16931 */;

let closure_2 = _mod16893([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16891(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16909;
    let tmp14Result = tmp14(_mod16931, key10010);
    let tmp2 = !tmp14Result && tmp12(16909)(tmp, key10010);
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
    if (_mod16909(tmp, tmp7)) {
      let tmp5Result = tmp5(16932);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
