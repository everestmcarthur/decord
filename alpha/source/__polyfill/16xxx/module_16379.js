// Module ID: 16379
// Function ID: 16380
// Dependencies: [16354]

// Module 16379
import _mod16354 from "module_16354" /* 16354 */;

let fn;
if (_mod16354) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
