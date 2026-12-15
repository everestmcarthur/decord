// Module ID: 15766
// Function ID: 15767
// Name: arrayIncludes
// Dependencies: [15767]

// Module 15766 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15767 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
