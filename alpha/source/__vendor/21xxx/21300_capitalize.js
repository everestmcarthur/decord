// Module ID: 21300
// Function ID: 21301
// Name: capitalize
// Dependencies: [21301, 625]

// Module 21300 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 21301 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
