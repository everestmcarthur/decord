// Module ID: 1570
// Function ID: 1571
// Dependencies: []
// Exports: isArrayEqual

// Module 1570

export function isArrayEqual(arr, arg1) {
  const f84541 = (item, index) => Object.is(item, closure_0[index]);
  let closure_0 = arg1;
  let tmp = arr === arg1;
  if (!tmp) {
    tmp = arr.length === arg1.length && arr.every(f84541);
    arr.length === arg1.length && arr.every(f84541);
  }
  return tmp;
}
