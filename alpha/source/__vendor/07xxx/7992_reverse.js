// Module ID: 7992
// Function ID: 7993
// Name: reverse
// Dependencies: []

// Module 7992 (reverse)

export default function reverse(arg0) {
  let callResult = arg0;
  if (null != arg0) {
    callResult = reverse.call(arg0);
  }
  return callResult;
};
