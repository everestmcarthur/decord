// Module ID: 16284
// Function ID: 16285
// Dependencies: [16273, 16248]

// Module 16284
import _mod16248 from "module_16248" /* 16248 */;
import module_16273 from "module_16273" /* 16273 */;

let _moduleResult = module_16273(_mod16248.document);
if (_moduleResult) {
  const _module1 = module_16273;
  _moduleResult = _module1(_mod16248.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16248.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
