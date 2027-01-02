// Module ID: 16922
// Function ID: 16923
// Dependencies: [16911, 16886]

// Module 16922
import _mod16886 from "module_16886" /* 16886 */;
import module_16911 from "module_16911" /* 16911 */;

let _moduleResult = module_16911(_mod16886.document);
if (_moduleResult) {
  const _module1 = module_16911;
  _moduleResult = _module1(_mod16886.document.createElement);
}
let c2 = _moduleResult;

export default (arg0) => {
  let element;
  const tmp = c2;
  if (tmp) {
    const _document = _mod16886.document;
    element = _document.createElement(arg0);
  } else {
    element = {};
  }
  return element;
};
