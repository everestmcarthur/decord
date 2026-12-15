// Module ID: 20990
// Function ID: 20991
// Name: capitalize
// Dependencies: [20991, 625]

// Module 20990 (capitalize)
import toString from "toString" /* 625 */;
import createCaseFirst from "createCaseFirst" /* 20991 */;


export default function capitalize(arg0) {
  const tmp = createCaseFirst;
  const str = toString(arg0);
  return tmp(str.toLowerCase());
};
