// Module ID: 20050
// Function ID: 20051
// Dependencies: [8061, 20051, 20052, 5592]

// Module 20050
import baseFlatten from "baseFlatten" /* 5592 */;
import baseRest from "baseRest" /* 8061 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20051 */;
import baseDifference from "baseDifference" /* 20052 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20051), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
