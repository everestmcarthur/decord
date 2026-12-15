// Module ID: 5591
// Function ID: 5592
// Name: flatten
// Dependencies: [5592]

// Module 5591 (flatten)
import baseFlatten from "baseFlatten" /* 5592 */;


export default function flatten(arg0) {
  let items;
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  if (num) {
    items = baseFlatten(arg0, 1);
  } else {
    items = [];
  }
  return items;
};
