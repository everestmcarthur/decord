// Module ID: 16887
// Function ID: 16888
// Dependencies: [16886]

// Module 16887
import _mod16886 from "module_16886" /* 16886 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16886, arg0, obj);
  } catch (err) {
    _mod16886[arg0] = value;
  }
  return value;
};
