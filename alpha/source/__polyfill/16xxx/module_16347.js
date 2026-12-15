// Module ID: 16347
// Function ID: 16348
// Dependencies: [16346]

// Module 16347
import _mod16346 from "module_16346" /* 16346 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16346, arg0, obj);
  } catch (err) {
    _mod16346[arg0] = value;
  }
  return value;
};
