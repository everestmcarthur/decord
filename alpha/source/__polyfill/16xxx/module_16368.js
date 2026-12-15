// Module ID: 16368
// Function ID: 16369
// Dependencies: [16353]

// Module 16368
import _mod16353 from "module_16353" /* 16353 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16353((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
