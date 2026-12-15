// Module ID: 5575
// Function ID: 5576
// Name: cloneTypedArray
// Dependencies: [5573]

// Module 5575 (cloneTypedArray)
import cloneArrayBuffer from "cloneArrayBuffer" /* 5573 */;


export default function cloneTypedArray(buffer, arg1) {
  const tmp = arg1;
  if (tmp) {
    buffer = cloneArrayBuffer(buffer.buffer);
  } else {
    buffer = buffer.buffer;
  }
  const constructor = new buffer.constructor(buffer, buffer.byteOffset, buffer.length);
  return constructor;
};
