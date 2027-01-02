// Module ID: 16947
// Function ID: 16948
// Dependencies: [16911, 16886, 16948, 16902, 16949, 16931, 16909, 16942]

// Module 16947
import _mod16886 from "module_16886" /* 16886 */;
import _mod16902 from "module_16902" /* 16902 */;
import _mod16911 from "module_16911" /* 16911 */;
import _mod16931 from "module_16931" /* 16931 */;
import _mod16942 from "module_16942" /* 16942 */;
import _mod16948 from "module_16948" /* 16948 */;
import _mod16949 from "module_16949" /* 16949 */;

const require = globalThis.__r;

let fn4;
let fn5;
let fn6;
if (!_mod16948) {
  let fn;
  let fn2;
  let fn3;
  if (!_mod16902.state) {
    let tmp = _mod16949("state");
    let closure_6 = tmp;
    _mod16931[tmp] = true;
    fn = function t(facade, arg1) {
      const tmp3 = closure_6;
      if (require("module_16909")(facade, closure_6)) {
        const self = this;
        const self2 = this;
        const typeError = new tmp(16886).TypeError("Object already initialized");
        throw typeError;
      } else {
        arg1.facade = facade;
        _mod16942(facade, tmp3, arg1);
        return arg1;
      }
    };
    fn4 = fn;
    fn2 = function n(arg0) {
      return require("module_16909")(arg0, closure_6) ? arg0[closure_6] : {};
    };
    fn5 = fn2;
    fn3 = function u(arg0) {
      return require("module_16909")(arg0, closure_6);
    };
    fn6 = fn3;
  }
  let obj = {
    set: fn,
    get: fn2,
    has: fn3,
    enforce(toString) {
        let tmp2;
        if (fn6(toString)) {
          tmp2 = fn5(toString);
        } else {
          tmp2 = fn4(toString, {});
        }
        return tmp2;
      },
    getterFor(arg0) {
        let closure_0 = arg0;
        return (arg0) => {
          if (_mod16911(arg0)) {
            const tmp4 = fn5(arg0);
            if (tmp4.type === closure_0) {
              return tmp4;
            }
          }
          const typeError = new _mod16886.TypeError("Incompatible receiver, " + closure_0 + " required");
          throw typeError;
        };
      }
  };
  module.exports = obj;
}
let state = _mod16902.state;
if (!state) {
  const _module = _mod16902;
  let self = this;
  let self2 = this;
  const weakMap = new _mod16886.WeakMap();
  let tmp4 = weakMap;
  _module.state = weakMap;
  state = weakMap;
}
({ get: state.get, has: state.has, set: state.set } = state);
fn4 = function t(facade, arg1) {
  const obj = state;
  if (state.has(facade)) {
    const self = this;
    const self2 = this;
    const typeError = new _mod16886.TypeError("Object already initialized");
    throw typeError;
  } else {
    arg1.facade = facade;
    const result = obj.set(facade, arg1);
    return arg1;
  }
};
fn5 = function n(arg0) {
  const tmp = state.get(arg0) || {};
  return tmp;
};
fn6 = function u(arg0) {
  return state.has(arg0);
};
fn3 = fn6;
fn2 = fn5;
fn = fn4;
