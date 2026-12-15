// Module ID: 16381
// Function ID: 16382
// Dependencies: [16349, 16350, 16382]

// Module 16381
import _mod16350 from "module_16350" /* 16350 */;
import _mod16382 from "module_16382" /* 16382 */;
import getOwnPropertyDescriptor from "module_16349" /* 16349 */;

const f68380 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16382("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16350(f68380);

export default !getOwnPropertyDescriptor && !_mod16350(f68380);
