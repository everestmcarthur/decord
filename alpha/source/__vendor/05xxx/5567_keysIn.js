// Module ID: 5567
// Function ID: 5568
// Name: keysIn
// Dependencies: [518, 532, 5568]

// Module 5567 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5568)(arg0);
  }
  return tmp3;
};
