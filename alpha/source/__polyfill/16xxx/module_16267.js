// Module ID: 16267
// Function ID: 16268
// Dependencies: [16252, 16248, 16268]

// Module 16267
import _mod16248 from "module_16248" /* 16248 */;
import _mod16252 from "module_16252" /* 16252 */;

const prop = Object.getOwnPropertySymbols && !_mod16252(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16248;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16268) && tmp2(16268) < 41;
    const tmp6 = !Symbol.sham && tmp2(16268) && tmp2(16268) < 41;
  }
  return tmp5;
});

export default prop;
