// Module ID: 16251
// Function ID: 16252
// Dependencies: [16252]

// Module 16251
import _mod16252 from "module_16252" /* 16252 */;


export default !_mod16252(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
