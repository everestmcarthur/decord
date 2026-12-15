// Module ID: 16404
// Function ID: 16405
// Dependencies: [16405, 16353, 16349, 16350, 16369, 16406, 16407, 16372]

// Module 16404
import _mod16349 from "module_16349" /* 16349 */;
import _mod16350 from "module_16350" /* 16350 */;
import _mod16353 from "module_16353" /* 16353 */;
import _mod16369 from "module_16369" /* 16369 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16406 from "module_16406" /* 16406 */;
import _mod16407 from "module_16407" /* 16407 */;
import prop from "module_16405" /* 16405 */;

let closure_5 = _mod16353("".slice);
let closure_6 = _mod16353("".replace);
let closure_7 = _mod16353([].join);
let tmp = _mod16349 && !_mod16350(() => 8 !== defineProperty(() => {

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
  const tmp10 = _mod16369(toString, "name");
  let tmp11 = !tmp10;
  if (tmp10) {
    tmp11 = _mod16406.CONFIGURABLE && toString.name !== text2;
    _mod16406.CONFIGURABLE && toString.name !== text2;
  }
  if (tmp11) {
    if (_mod16349) {
      const obj = { value: text2, configurable: true };
      defineProperty(toString, "name", obj);
    } else {
      toString.name = text2;
    }
  }
  const tmp15 = closure_8 && arg2 && tmp8(16369)(arg2, "arity") && toString.length !== arg2.arity;
  if (tmp15) {
    const obj2 = { value: arg2.arity };
    defineProperty(toString, "length", obj2);
  }
  try {
    if (arg2) {
      if (_mod16369(arg2, "constructor")) {
        if (arg2.constructor) {
          if (_mod16349) {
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
  const tmp8Result = _mod16407;
  const enforceResult = tmp8Result.enforce(toString);
  if (!_mod16369(enforceResult, "source")) {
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
  let source = _mod16372(this);
  if (source) {
    const tmpResult = _mod16407;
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
