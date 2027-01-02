// Module ID: 16905
// Function ID: 16906
// Dependencies: [16890, 16886, 16906]

// Module 16905
import _mod16886 from "module_16886" /* 16886 */;
import _mod16890 from "module_16890" /* 16890 */;

const prop = Object.getOwnPropertySymbols && !_mod16890(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16886;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16906) && tmp2(16906) < 41;
    const tmp6 = !Symbol.sham && tmp2(16906) && tmp2(16906) < 41;
  }
  return tmp5;
});

export default prop;
