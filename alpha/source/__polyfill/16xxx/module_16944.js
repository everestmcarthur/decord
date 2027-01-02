// Module ID: 16944
// Function ID: 16945
// Dependencies: [16945, 16893, 16889, 16890, 16909, 16946, 16947, 16912]

// Module 16944
import _mod16889 from "module_16889" /* 16889 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16909 from "module_16909" /* 16909 */;
import _mod16912 from "module_16912" /* 16912 */;
import _mod16946 from "module_16946" /* 16946 */;
import _mod16947 from "module_16947" /* 16947 */;
import prop from "module_16945" /* 16945 */;

let closure_5 = _mod16893("".slice);
let closure_6 = _mod16893("".replace);
let closure_7 = _mod16893([].join);
let tmp = _mod16889 && !_mod16890(() => 8 !== defineProperty(() => {

}, "length", { value: 8 }).length);
let closure_8 = tmp;
const str = String(String);
let closure_9 = str.split("String");
const fn = (toString, toString2, arg2) => {
  let text = toString2;
  const tmp = String;
  if ("Symbol(" === closure_5(String(toString2), 0, 7)) {
    text = `${"[" + closure_6(tmp(toString2), /^Symbol\(([^)]*)\).*$/, "$1")}]`;
  }
  let text1 = text;
  const tmp4 = arg2 && arg2.getter;
  if (tmp4) {
    text1 = `get ${tmp2}`;
  }
  let text2 = text1;
  const tmp6 = arg2 && arg2.setter;
  if (tmp6) {
    text2 = `set ${tmp5}`;
  }
  const tmp10 = _mod16909(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16946.CONFIGURABLE && toString.name !== text2;
    _mod16946.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16889) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16909)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16909(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16889) {
            defineProperty(toString, "prototype", { writable: false });
          }
        }
      }
    }
    if (toString.prototype) {
      toString.prototype = undefined;
    }
  } catch (err) {
  }
  const tmp8Result = _mod16947;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16909(enforceResult, "source")) {
    let str10 = "";
    const tmp21 = closure_7;
    const tmp22 = closure_9;
    if (typeof text2 === "string") {
      str10 = text2;
    }
    enforceResult.source = tmp21(tmp22, str10);
  }
  return toString;
};
function toString() {
  const self = this;
  let source = _mod16912(this);
  if (source) {
    const tmpResult = _mod16947;
    source = tmpResult.get(self).source;
  }
  if (!source) {
    source = prop(self);
  }
  return source;
}
fn(toString, "toString");
prototype.toString = toString;

export default fn;
