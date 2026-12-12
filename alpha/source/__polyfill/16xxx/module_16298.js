// Module ID: 16298
// Function ID: 16299
// Dependencies: []

// Module 16298
const tmp = Math.trunc || (function trunc(arg0) {
  return 0 < +arg0 ? floor : ceil(+arg0);
});

export default tmp;
