// Module ID: 5570
// Function ID: 5571
// Name: copySymbols
// Dependencies: [5563, 658]

// Module 5570 (copySymbols)
import stubArray from "stubArray" /* 658 */;
import copyObject from "copyObject" /* 5563 */;


export default function copySymbols(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, stubArray(arg0), arg1);
};
