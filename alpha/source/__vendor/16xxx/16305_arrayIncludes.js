// Module ID: 16305
// Function ID: 16306
// Name: arrayIncludes
// Dependencies: [16306]

// Module 16305 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16306 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
