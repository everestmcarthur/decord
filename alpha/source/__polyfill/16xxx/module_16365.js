// Module ID: 16365
// Function ID: 16366
// Dependencies: [16350, 16346, 16366]

// Module 16365
import _mod16346 from "module_16346" /* 16346 */;
import _mod16350 from "module_16350" /* 16350 */;

const prop = Object.getOwnPropertySymbols && !_mod16350(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16346;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16366) && tmp2(16366) < 41;
    const tmp6 = !Symbol.sham && tmp2(16366) && tmp2(16366) < 41;
  }
  return tmp5;
});

export default prop;
