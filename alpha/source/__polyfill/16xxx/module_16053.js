// Module ID: 16053
// Function ID: 16054
// Dependencies: [16050]

// Module 16053
import _mod16050 from "module_16050" /* 16050 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16050(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
