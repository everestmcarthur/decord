// Module ID: 11398
// Function ID: 11399
// Dependencies: [11351, 11358, 11360, 11384, 11396, 11399, 11400, 11402, 11403, 11404, 11405, 11406, 11407, 11408, 11409, 11391]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11398
import _mod11384 from "module_11384" /* 11384 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11391 */;
import _mod11396 from "module_11396" /* 11396 */;
import _mod11399 from "module_11399" /* 11399 */;
import _mod11400 from "module_11400" /* 11400 */;
import _mod11402 from "module_11402" /* 11402 */;
import _mod11403 from "module_11403" /* 11403 */;
import _mod11404 from "module_11404" /* 11404 */;
import _mod11405 from "module_11405" /* 11405 */;
import _mod11406 from "module_11406" /* 11406 */;
import _mod11407 from "module_11407" /* 11407 */;
import _mod11408 from "module_11408" /* 11408 */;
import _mod11409 from "module_11409" /* 11409 */;
import { Chrono } from "module_11351" /* 11351 */;

const require = globalThis.__r;

function createConfiguration(flag, arg1) {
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
  items = [new module_11396.default(), , , , , , ];
  new module_11396.default();
  items[1] = new module_11384.default(flag2);
  new module_11384.default(flag2);
  items[2] = new module_11399.default();
  new module_11399.default();
  items[3] = new module_11402.default();
  new module_11402.default();
  items[4] = new module_11407.default();
  new module_11407.default();
  items[5] = new module_11400.default();
  new module_11400.default();
  items[6] = new module_11409.default();
  new module_11409.default();
  items1 = [new module_11403.default(), ];
  new module_11403.default();
  items1[1] = new module_11404.default();
  new module_11404.default();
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
  const _default = new module_11406.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11405.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11408.default();
  unshift3(_default2);
  return tmp;
}
const module_11384 = fn(_mod11384);
const module_11396 = fn(_mod11396);
const module_11399 = fn(_mod11399);
const module_11400 = fn(_mod11400);
const module_11402 = fn(_mod11402);
const module_11403 = fn(_mod11403);
const module_11404 = fn(_mod11404);
const module_11405 = fn(_mod11405);
const module_11406 = fn(_mod11406);
const module_11407 = fn(_mod11407);
const module_11408 = fn(_mod11408);
const module_11409 = fn(_mod11409);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11406.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11405.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11408.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11351").Chrono(createConfiguration(true));
const Chrono_export = require("module_11351").Chrono;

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
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
