// Module ID: 5583
// Function ID: 5584
// Name: flatRest
// Dependencies: [5584, 5594]

// Module 5583 (flatRest)
import flatRest from "flatRest" /* 5584 */;
import basePick from "basePick" /* 5594 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
