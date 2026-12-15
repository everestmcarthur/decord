// Module ID: 16151
// Function ID: 16152
// Dependencies: [16148]

// Module 16151
import _mod16148 from "module_16148" /* 16148 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16148(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
