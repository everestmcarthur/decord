// Module ID: 15767
// Function ID: 15768
// Name: baseIndexOf
// Dependencies: [15768, 5526, 15769]

// Module 15767 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5526 */;
import strictIndexOf from "strictIndexOf" /* 15768 */;
import baseIsNaN from "baseIsNaN" /* 15769 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  let tmp3Result;
  if (arg1 == arg1) {
    tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    const tmp3 = baseFindIndex;
    tmp3Result = tmp3(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};
