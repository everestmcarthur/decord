// Module ID: 17820
// Function ID: 17821
// Name: _regeneratorRuntime
// Dependencies: [17821]

// Module 17820 (_regeneratorRuntime)
import _regeneratorRuntime from "_regeneratorRuntime" /* 17821 */;

const tmp = _regeneratorRuntime();
try {
  globalThis.regeneratorRuntime = tmp;
} catch (err) {
  const _globalThis = globalThis;
  if (typeof globalThis === "object") {
    const _globalThis2 = globalThis;
    globalThis.regeneratorRuntime = tmp;
  } else {
    const _Function = Function;
    Function("r", "regeneratorRuntime = r")(tmp);
  }
}

export default tmp;
