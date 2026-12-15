// Module ID: 20982
// Function ID: 20983
// Name: createCompounder
// Dependencies: [20983, 20990]

// Module 20982 (createCompounder)
import createCompounder from "createCompounder" /* 20983 */;
import capitalize from "capitalize" /* 20990 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
