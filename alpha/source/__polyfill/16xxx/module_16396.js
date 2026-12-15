// Module ID: 16396
// Function ID: 16397
// Dependencies: []

// Module 16396
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
