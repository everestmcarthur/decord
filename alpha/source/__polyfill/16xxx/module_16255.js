// Module ID: 16255
// Function ID: 16256
// Dependencies: [16256]

// Module 16255
import module_16256_mod from "module_16256" /* 16256 */;

const call = prototype.call;
let module_16256 = module_16256_mod;
if (module_16256) {
  const bind = prototype.bind;
  module_16256 = bind.bind(call, call);
}
if (!module_16256) {
  module_16256 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16256;
