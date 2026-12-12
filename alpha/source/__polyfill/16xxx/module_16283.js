// Module ID: 16283
// Function ID: 16284
// Dependencies: [16251, 16252, 16284]

// Module 16283
import _mod16252 from "module_16252" /* 16252 */;
import _mod16284 from "module_16284" /* 16284 */;
import getOwnPropertyDescriptor from "module_16251" /* 16251 */;

const f68012 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16284("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16252(f68012);

export default !getOwnPropertyDescriptor && !_mod16252(f68012);
