// Module ID: 11356
// Function ID: 11357
// Dependencies: [11264, 11271, 11273, 11357, 11358, 11359, 11360, 11297, 11361, 11363, 11364, 11365, 11366, 11367, 11368, 11369, 11370, 11371, 11372, 11373, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11356
import _mod11297 from "module_11297" /* 11297 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11357 from "module_11357" /* 11357 */;
import _mod11358 from "module_11358" /* 11358 */;
import _mod11359 from "module_11359" /* 11359 */;
import _mod11360 from "module_11360" /* 11360 */;
import _mod11361 from "module_11361" /* 11361 */;
import _mod11363 from "module_11363" /* 11363 */;
import _mod11364 from "module_11364" /* 11364 */;
import _mod11365 from "module_11365" /* 11365 */;
import _mod11366 from "module_11366" /* 11366 */;
import _mod11367 from "module_11367" /* 11367 */;
import _mod11368 from "module_11368" /* 11368 */;
import _mod11369 from "module_11369" /* 11369 */;
import _mod11370 from "module_11370" /* 11370 */;
import _mod11371 from "module_11371" /* 11371 */;
import _mod11372 from "module_11372" /* 11372 */;
import _mod11373 from "module_11373" /* 11373 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11297.default(flag2), , , , , , , , , ];
  new module_11297.default(flag2);
  items[1] = new module_11361.default();
  new module_11361.default();
  items[2] = new module_11364.default();
  new module_11364.default();
  items[3] = new module_11365.default();
  new module_11365.default();
  items[4] = new module_11363.default();
  new module_11363.default();
  items[5] = new module_11368.default();
  new module_11368.default();
  items[6] = new module_11366.default();
  new module_11366.default();
  items[7] = new module_11367.default(flag);
  new module_11367.default(flag);
  items[8] = new module_11372.default(flag);
  new module_11372.default(flag);
  items[9] = new module_11373.default(flag);
  new module_11373.default(flag);
  items1 = [new module_11358.default(), ];
  new module_11358.default();
  items1[1] = new module_11357.default();
  new module_11357.default();
  return includeCommonConfiguration(obj, flag);
}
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
function createCasualConfiguration() {
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11359.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11360.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11369.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_11365.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_11371.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_11370.default();
  unshift6(_default5);
  return tmp;
}
const module_11357 = fn(_mod11357);
const module_11358 = fn(_mod11358);
const module_11359 = fn(_mod11359);
const module_11360 = fn(_mod11360);
const module_11297 = fn(_mod11297);
const module_11361 = fn(_mod11361);
const module_11363 = fn(_mod11363);
const module_11364 = fn(_mod11364);
const module_11365 = fn(_mod11365);
const module_11366 = fn(_mod11366);
const module_11367 = fn(_mod11367);
const module_11368 = fn(_mod11368);
const module_11369 = fn(_mod11369);
const module_11370 = fn(_mod11370);
const module_11371 = fn(_mod11371);
const module_11372 = fn(_mod11372);
const module_11373 = fn(_mod11373);
const chrono = new require("module_11264").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11264").Chrono(createConfiguration(true));

export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { createCasualConfiguration };
export { createConfiguration };
export const Chrono = require("module_11264").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
