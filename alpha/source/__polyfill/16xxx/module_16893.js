// Module ID: 16893
// Function ID: 16894
// Dependencies: [16894]

// Module 16893
import module_16894_mod from "module_16894" /* 16894 */;

const call = prototype.call;
let module_16894 = module_16894_mod;
if (module_16894) {
  const bind = prototype.bind;
  module_16894 = bind.bind(call, call);
}
if (!module_16894) {
  module_16894 = (arg0) => {
    let closure_0 = arg0;
    return function() {
      return call(...arguments);
    };
  };
}

export default module_16894;
