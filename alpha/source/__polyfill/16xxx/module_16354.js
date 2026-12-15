// Module ID: 16354
// Function ID: 16355
// Dependencies: [16350]

// Module 16354
import _mod16350 from "module_16350" /* 16350 */;


export default !_mod16350(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
