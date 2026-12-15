// Module ID: 5982
// Function ID: 5983
// Name: StripeError
// Dependencies: [5981, 2]

// Module 5982 (StripeError)
import BillingError from "BillingError" /* 5981 */;
import size from "module_2" /* 2 */;

class StripeError extends BillingError {
  constructor(error) {
    let message;
    let obj2;
    let param;
    let tmp6;
    error = error.error;
    if (null != error.param) {
      const obj = { body: obj2 };
      obj2 = {};
      ({ param, message } = error);
      const items = [message];
      obj2[param] = items;
      const self3 = this;
      const self4 = this;
      tmp6 = new tmp(obj, message, param, items);
    } else {
      const self = this;
      const self2 = this;
      tmp6 = new tmp(error.message, tmp3, tmp2, error);
    }
    return tmp6;
  }
}
const result = size.fileFinishedImporting("errors/StripeError.tsx");

export default StripeError;
