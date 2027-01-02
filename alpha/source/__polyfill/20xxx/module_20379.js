// Module ID: 20379
// Function ID: 20380
// Dependencies: [8170, 20380, 20381, 5680]

// Module 20379
import baseFlatten from "baseFlatten" /* 5680 */;
import baseRest from "baseRest" /* 8170 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20380 */;
import baseDifference from "baseDifference" /* 20381 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20380), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
