// Module ID: 11950
// Function ID: 11951
// Name: includeCommonConfiguration
// Dependencies: [11951, 11952, 11947, 11953, 11954, 11955, 11956]
// Exports: includeCommonConfiguration

// Module 11950 (includeCommonConfiguration)
import _mod11947 from "module_11947" /* 11947 */;
import _mod11951 from "module_11951" /* 11951 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod11953 from "module_11953" /* 11953 */;
import _mod11954 from "module_11954" /* 11954 */;
import _mod11955 from "module_11955" /* 11955 */;
import _mod11956 from "module_11956" /* 11956 */;

const fn = this && this.__importDefault || ((__esModule) => {
  let tmp2;
  const tmp = __esModule;
  if (!tmp) {
    tmp2 = { default: __esModule };
    const obj = { default: __esModule };
  } else {
    tmp2 = __esModule;
  }
  return tmp2;
});
const module_11951 = fn(_mod11951);
const module_11952 = fn(_mod11952);
const module_11947 = fn(_mod11947);
const module_11953 = fn(_mod11953);
const module_11954 = fn(_mod11954);
const module_11955 = fn(_mod11955);
const module_11956 = fn(_mod11956);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11955.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11956.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11952.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11947.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11951.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11947.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11953.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11954.default(flag);
  push4(_default7);
  return parsers;
}
