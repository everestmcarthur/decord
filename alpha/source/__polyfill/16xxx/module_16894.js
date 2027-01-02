// Module ID: 16894
// Function ID: 16895
// Dependencies: [16890]

// Module 16894
import _mod16890 from "module_16890" /* 16890 */;


export default !_mod16890(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
