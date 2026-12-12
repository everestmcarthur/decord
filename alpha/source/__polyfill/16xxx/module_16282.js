// Module ID: 16282
// Function ID: 16283
// Dependencies: [16274, 16273, 16281]

// Module 16282
import _mod16273 from "module_16273" /* 16273 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16281 from "module_16281" /* 16281 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16274(toString)) {
      const tmpResult = _mod16273;
      const tmp4 = _mod16281(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16274(valueOf)) {
    const tmp5Result = _mod16273;
    const tmp8 = _mod16281(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16274(toString2)) {
      const tmp5Result2 = _mod16273;
      const tmp10 = _mod16281(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
    }
  }
  const tmp11 = new TypeError("Can't convert object to primitive value");
  throw tmp11;
};
