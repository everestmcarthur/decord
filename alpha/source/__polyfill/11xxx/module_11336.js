// Module ID: 11336
// Function ID: 11337
// Dependencies: [11337, 11339, 11340, 11341, 11342, 11343, 11344, 11264, 11271, 11273, 11345, 11346, 11310, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11336
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11310 from "module_11310" /* 11310 */;
import _mod11337 from "module_11337" /* 11337 */;
import _mod11339 from "module_11339" /* 11339 */;
import _mod11340 from "module_11340" /* 11340 */;
import _mod11341 from "module_11341" /* 11341 */;
import _mod11342 from "module_11342" /* 11342 */;
import _mod11343 from "module_11343" /* 11343 */;
import _mod11344 from "module_11344" /* 11344 */;
import _mod11345 from "module_11345" /* 11345 */;
import _mod11346 from "module_11346" /* 11346 */;
import { Chrono } from "module_11264" /* 11264 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11337.default(), , , , ];
  new module_11337.default();
  items[1] = new module_11341.default();
  new module_11341.default();
  items[2] = new module_11346.default();
  new module_11346.default();
  items[3] = new module_11342.default();
  new module_11342.default();
  items[4] = new module_11343.default();
  new module_11343.default();
  items1 = [new module_11345.default(), , ];
  new module_11345.default();
  items1[1] = new module_11344.default();
  new module_11344.default();
  items1[2] = new module_11339.default();
  new module_11339.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11310.default));
  return result;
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_11340.default();
  unshift(_default);
  return tmp;
}
const module_11337 = fn(_mod11337);
const module_11339 = fn(_mod11339);
const module_11340 = fn(_mod11340);
const module_11341 = fn(_mod11341);
const module_11342 = fn(_mod11342);
const module_11343 = fn(_mod11343);
const module_11344 = fn(_mod11344);
const module_11345 = fn(_mod11345);
const module_11346 = fn(_mod11346);
const module_11310 = fn(_mod11310);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11340.default();
unshift(_default);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11264").Chrono(createConfiguration(true));
const Chrono_export = require("module_11264").Chrono;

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
