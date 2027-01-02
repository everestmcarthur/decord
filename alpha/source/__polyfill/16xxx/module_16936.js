// Module ID: 16936
// Function ID: 16937
// Dependencies: []

// Module 16936
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
