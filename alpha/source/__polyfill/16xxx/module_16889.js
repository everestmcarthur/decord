// Module ID: 16889
// Function ID: 16890
// Dependencies: [16890]

// Module 16889
import _mod16890 from "module_16890" /* 16890 */;


export default !_mod16890(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
