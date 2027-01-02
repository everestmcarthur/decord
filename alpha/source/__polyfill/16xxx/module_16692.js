// Module ID: 16692
// Function ID: 16693
// Dependencies: [16689]

// Module 16692
import _mod16689 from "module_16689" /* 16689 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16689(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
