// Module ID: 16254
// Function ID: 16255
// Dependencies: [16255, 16252, 16257]

// Module 16254
import _mod16252 from "module_16252" /* 16252 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16257 from "module_16257" /* 16257 */;

let fn = Object;
let closure_3 = _mod16255("".split);
if (_mod16252(() => {
  const obj = Object("z");
  return !obj.propertyIsEnumerable(0);
})) {
  fn = (arg0) => {
    let tmp2;
    if ("String" === _mod16257(arg0)) {
      tmp2 = closure_3(arg0, "");
    } else {
      tmp2 = Object(arg0);
    }
    return tmp2;
  };
}

export default fn;
