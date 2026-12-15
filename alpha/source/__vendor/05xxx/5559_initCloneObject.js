// Module ID: 5559
// Function ID: 5560
// Name: initCloneObject
// Dependencies: [545, 5560, 5561]

// Module 5559 (initCloneObject)
import isPrototype from "isPrototype" /* 545 */;
import isObject from "isObject" /* 5560 */;
import overArg from "overArg" /* 5561 */;


export default function initCloneObject(arg0) {
  if (typeof arg0.constructor === "function") {
    if (!isPrototype(arg0)) {
      const tmp = isObject;
      tmp(overArg(arg0));
    }
    return {};
  }
};
