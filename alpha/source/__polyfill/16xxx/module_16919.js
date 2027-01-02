// Module ID: 16919
// Function ID: 16920
// Dependencies: [16894]

// Module 16919
import _mod16894 from "module_16894" /* 16894 */;

let fn;
if (_mod16894) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
