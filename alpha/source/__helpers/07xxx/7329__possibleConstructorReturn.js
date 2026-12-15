// Module ID: 7329
// Function ID: 7330
// Name: _possibleConstructorReturn
// Dependencies: [7314, 7330]

// Module 7329 (_possibleConstructorReturn)
import _typeof from "_typeof" /* 7314 */;
import _assertThisInitialized from "_assertThisInitialized" /* 7330 */;


export default function _possibleConstructorReturn(arg0, fn) {
  const tmp = fn;
  if (tmp) {
    _typeof;
    return fn;
  }
  if (undefined !== fn) {
    const _TypeError = TypeError;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("Derived constructors may only return object or undefined");
    throw typeError;
  } else {
    return _assertThisInitialized(arg0);
  }
};
