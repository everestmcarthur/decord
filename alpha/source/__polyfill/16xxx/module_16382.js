// Module ID: 16382
// Function ID: 16383
// Dependencies: [16371, 16346]

// Module 16382
import _mod16346 from "module_16346" /* 16346 */;
import module_16371 from "module_16371" /* 16371 */;

let _moduleResult = module_16371(_mod16346.document);
if (_moduleResult) {
  const _module1 = module_16371;
  _moduleResult = _module1(_mod16346.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16346.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
