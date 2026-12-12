// Module ID: 16249
// Function ID: 16250
// Dependencies: [16248]

// Module 16249
import _mod16248 from "module_16248" /* 16248 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16248, arg0, obj);
  } catch (err) {
    _mod16248[arg0] = value;
  }
  return value;
};
