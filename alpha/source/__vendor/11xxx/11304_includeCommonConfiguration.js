// Module ID: 11304
// Function ID: 11305
// Name: includeCommonConfiguration
// Dependencies: [11305, 11306, 11301, 11307, 11308, 11309, 11310]
// Exports: includeCommonConfiguration

// Module 11304 (includeCommonConfiguration)
import _mod11301 from "module_11301" /* 11301 */;
import _mod11305 from "module_11305" /* 11305 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11307 from "module_11307" /* 11307 */;
import _mod11308 from "module_11308" /* 11308 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11310 from "module_11310" /* 11310 */;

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
const module_11305 = fn(_mod11305);
const module_11306 = fn(_mod11306);
const module_11301 = fn(_mod11301);
const module_11307 = fn(_mod11307);
const module_11308 = fn(_mod11308);
const module_11309 = fn(_mod11309);
const module_11310 = fn(_mod11310);

export function includeCommonConfiguration(parsers, flag) {
  if (flag === undefined) {
    flag = false;
  }
  parsers = parsers.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11309.default();
  unshift(_default);
  const refiners = parsers.refiners;
  const unshift2 = refiners.unshift;
  const _default1 = new module_11310.default();
  unshift2(_default1);
  const refiners1 = parsers.refiners;
  const unshift3 = refiners1.unshift;
  const _default2 = new module_11306.default();
  unshift3(_default2);
  const refiners2 = parsers.refiners;
  const unshift4 = refiners2.unshift;
  const _default3 = new module_11301.default();
  unshift4(_default3);
  const refiners3 = parsers.refiners;
  const push = refiners3.push;
  const _default4 = new module_11305.default();
  push(_default4);
  const refiners4 = parsers.refiners;
  const push2 = refiners4.push;
  const _default5 = new module_11301.default();
  push2(_default5);
  const refiners5 = parsers.refiners;
  const push3 = refiners5.push;
  const _default6 = new module_11307.default();
  push3(_default6);
  const refiners6 = parsers.refiners;
  const push4 = refiners6.push;
  const _default7 = new module_11308.default(flag);
  push4(_default7);
  return parsers;
}
