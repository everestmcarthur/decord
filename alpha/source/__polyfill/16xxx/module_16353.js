// Module ID: 16353
// Function ID: 16354
// Dependencies: [16354]

// Module 16353
import module_16354_mod from "module_16354" /* 16354 */;

const call = prototype.call;
let module_16354 = module_16354_mod;
if (module_16354) {
  const bind = prototype.bind;
  module_16354 = bind.bind(call, call);
}
if (!module_16354) {
  module_16354 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16354;
