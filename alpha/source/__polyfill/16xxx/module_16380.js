// Module ID: 16380
// Function ID: 16381
// Dependencies: [16372, 16371, 16379]

// Module 16380
import _mod16371 from "module_16371" /* 16371 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16379 from "module_16379" /* 16379 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16372(toString)) {
      const tmpResult = _mod16371;
      const tmp4 = _mod16379(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16372(valueOf)) {
    const tmp5Result = _mod16371;
    const tmp8 = _mod16379(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16372(toString2)) {
      const tmp5Result2 = _mod16371;
      const tmp10 = _mod16379(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
