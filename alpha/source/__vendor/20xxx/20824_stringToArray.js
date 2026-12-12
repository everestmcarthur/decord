// Module ID: 20824
// Function ID: 20825
// Name: stringToArray
// Dependencies: [20823, 20825, 20826]

// Module 20824 (stringToArray)
import hasUnicode from "hasUnicode" /* 20823 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20825)(arg0);
  } else {
    tmp3 = tmp(20826)(arg0);
  }
  return tmp3;
};
