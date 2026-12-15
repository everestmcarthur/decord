// Module ID: 20500
// Function ID: 20501
// Name: uniqWith
// Dependencies: [15765]

// Module 20500 (uniqWith)
import baseUniq from "baseUniq" /* 15765 */;


export default function uniqWith(arg0, fn) {
  let tmp;
  if (typeof fn === "function") {
    tmp = fn;
  }
  const tmp2 = arg0;
  if (tmp2) {
    if (arg0.length) {
      baseUniq(arg0, undefined, tmp);
    }
    return [];
  }
};
