// Module ID: 5524
// Function ID: 5525
// Name: toInteger
// Dependencies: [5525]

// Module 5524 (toInteger)
import toFinite from "toFinite" /* 5525 */;


export default function toInteger(arg0) {
  const tmp = toFinite(arg0);
  const result = tmp % 1;
  let num = 0;
  if (tmp == tmp) {
    let diff = tmp;
    if (result) {
      diff = tmp - result;
    }
    num = diff;
  }
  return num;
};
