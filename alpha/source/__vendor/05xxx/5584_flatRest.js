// Module ID: 5584
// Function ID: 5585
// Name: flatRest
// Dependencies: [5585, 5589, 5591]

// Module 5584 (flatRest)
import shortOut from "shortOut" /* 5585 */;
import overRest from "overRest" /* 5589 */;
import flatten from "flatten" /* 5591 */;


export default function flatRest(arg0) {
  const tmp = shortOut;
  const tmp2 = overRest;
  return tmp(tmp2(arg0, undefined, flatten), "" + arg0);
};
