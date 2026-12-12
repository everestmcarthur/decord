// Module ID: 19787
// Function ID: 19788
// Name: createAggregator
// Dependencies: [8072]

// Module 19787 (createAggregator)
import createAggregator from "createAggregator" /* 8072 */;


export default createAggregator((arg0, arg1, arg2) => {
  let num = 1;
  const tmp = arg2;
  if (tmp) {
    num = 0;
  }
  const arr = arg0[num];
  arr.push(arg1);
}, () => {
  const items = [[], []];
  return items;
});
