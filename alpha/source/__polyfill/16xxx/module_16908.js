// Module ID: 16908
// Function ID: 16909
// Dependencies: [16893]

// Module 16908
import _mod16893 from "module_16893" /* 16893 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16893((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
