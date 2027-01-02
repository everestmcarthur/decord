// Module ID: 16892
// Function ID: 16893
// Dependencies: [16893, 16890, 16895]

// Module 16892
import _mod16890 from "module_16890" /* 16890 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16895 from "module_16895" /* 16895 */;

let fn = Object;
let closure_3 = _mod16893("".split);
if (_mod16890(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16895(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
