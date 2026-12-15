// Module ID: 5566
// Function ID: 5567
// Name: baseAssignIn
// Dependencies: [5563, 5567]

// Module 5566 (baseAssignIn)
import copyObject from "copyObject" /* 5563 */;
import keysIn from "keysIn" /* 5567 */;


export default function baseAssignIn(arg0, arg1) {
  let tmp = arg0;
  if (tmp) {
    const tmp5 = copyObject;
    tmp = tmp5(arg1, keysIn(arg1), arg0);
  }
  return tmp;
};
