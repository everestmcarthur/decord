// Module ID: 5562
// Function ID: 5563
// Name: copySymbolsIn
// Dependencies: [5563, 5565]

// Module 5562 (copySymbolsIn)
import copyObject from "copyObject" /* 5563 */;
import _mod5565 from "module_5565" /* 5565 */;


export default function copySymbolsIn(arg0, arg1) {
  const tmp = copyObject;
  return tmp(arg0, _mod5565(arg0), arg1);
};
