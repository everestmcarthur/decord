// Module ID: 20821
// Function ID: 20822
// Name: uniqWith
// Dependencies: [16304]

// Module 20821 (uniqWith)
import baseUniq from "baseUniq" /* 16304 */;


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
