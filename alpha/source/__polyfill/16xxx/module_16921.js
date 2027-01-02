// Module ID: 16921
// Function ID: 16922
// Dependencies: [16889, 16890, 16922]

// Module 16921
import _mod16890 from "module_16890" /* 16890 */;
import _mod16922 from "module_16922" /* 16922 */;
import getOwnPropertyDescriptor from "module_16889" /* 16889 */;

const f70341 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod16922("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod16890(f70341);

export default !getOwnPropertyDescriptor && !_mod16890(f70341);
