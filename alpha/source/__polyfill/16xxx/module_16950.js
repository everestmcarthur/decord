// Module ID: 16950
// Function ID: 16951
// Dependencies: [16893, 16890, 16889, 16951, 16910, 16939, 16924, 16892, 16919]

// Module 16950
import _mod16889 from "module_16889" /* 16889 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16892 from "module_16892" /* 16892 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16910 from "module_16910" /* 16910 */;
import _mod16939 from "module_16939" /* 16939 */;

let closure_4 = _mod16893([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    let num;
    const tmp = _mod16910(arg0);
    const length = arguments.length;
    const f = _mod16939.f;
    for (let num = 1; length > num; num = num + 1) {
      let arr;
      let num2;
      let tmp3 = require;
      let tmp5 = _mod16892(arguments[num]);
      if (f) {
        let tmp8 = tmp3(16951)(tmp5);
        arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = tmp3(16951)(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp10 = require;
        let tmp12 = _mod16889;
        if (tmp12) {
          tmp12 = !tmp10(16919)(tmp2, tmp5, tmp9);
        }
        if (!tmp12) {
          tmp[tmp9] = tmp5[tmp9];
        }
      }
    }
    return tmp;
  };
}

export default assign;
