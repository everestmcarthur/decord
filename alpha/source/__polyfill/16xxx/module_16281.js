// Module ID: 16281
// Function ID: 16282
// Dependencies: [16256]

// Module 16281
import _mod16256 from "module_16256" /* 16256 */;

let fn;
if (_mod16256) {
  fn = call.bind(call);
} else {
  fn = function() {
    return call(...arguments);
  };
}

export default fn;
