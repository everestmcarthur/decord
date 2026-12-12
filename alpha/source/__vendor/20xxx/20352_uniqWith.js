// Module ID: 20352
// Function ID: 20353
// Name: uniqWith
// Dependencies: [15672]

// Module 20352 (uniqWith)
import baseUniq from "baseUniq" /* 15672 */;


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
