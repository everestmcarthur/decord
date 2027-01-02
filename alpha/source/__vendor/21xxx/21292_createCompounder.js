// Module ID: 21292
// Function ID: 21293
// Name: createCompounder
// Dependencies: [21293, 21300]

// Module 21292 (createCompounder)
import createCompounder from "createCompounder" /* 21293 */;
import capitalize from "capitalize" /* 21300 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
