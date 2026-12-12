// Module ID: 19902
// Function ID: 19903
// Dependencies: [7994, 19903, 19904, 5528]

// Module 19902
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7994 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19903 */;
import baseDifference from "baseDifference" /* 19904 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19903), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
