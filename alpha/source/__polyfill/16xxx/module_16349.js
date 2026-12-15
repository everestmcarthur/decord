// Module ID: 16349
// Function ID: 16350
// Dependencies: [16350]

// Module 16349
import _mod16350 from "module_16350" /* 16350 */;


export default !_mod16350(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
