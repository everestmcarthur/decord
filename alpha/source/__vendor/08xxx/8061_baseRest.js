// Module ID: 8061
// Function ID: 8062
// Name: baseRest
// Dependencies: [5585, 5589, 549]

// Module 8061 (baseRest)
import identity from "identity" /* 549 */;
import shortOut from "shortOut" /* 5585 */;
import overRest from "overRest" /* 5589 */;


export default function baseRest(arg0, arg1) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, arg1, identity), "" + arg0);
};
