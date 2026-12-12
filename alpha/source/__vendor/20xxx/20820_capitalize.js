// Module ID: 20820
// Function ID: 20821
// Name: capitalize
// Dependencies: [20821, 625]

// Module 20820 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20821 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
