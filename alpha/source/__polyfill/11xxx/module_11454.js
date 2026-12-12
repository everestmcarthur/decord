// Module ID: 11454
// Function ID: 11455
// Dependencies: [11264, 11271, 11273, 11297, 11309, 11455, 11457, 11458, 11459, 11304]
// Exports: createCasualConfiguration, createConfiguration, parse, parseDate

// Module 11454
import _mod11297 from "module_11297" /* 11297 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11309 from "module_11309" /* 11309 */;
import _mod11455 from "module_11455" /* 11455 */;
import _mod11457 from "module_11457" /* 11457 */;
import _mod11458 from "module_11458" /* 11458 */;
import _mod11459 from "module_11459" /* 11459 */;
import { Chrono } from "module_11264" /* 11264 */;

const require = globalThis.__r;

let items;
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
  let items;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11309.default(), , , , ];
  new module_11309.default();
  items[1] = new module_11297.default(flag);
  new module_11297.default(flag);
  items[2] = new module_11457.default();
  new module_11457.default();
  items[3] = new module_11455.default();
  new module_11455.default();
  items[4] = new module_11458.default();
  new module_11458.default();
  const result = includeCommonConfiguration(obj, false);
  const parsers = result.parsers;
  const unshift = parsers.unshift;
  const _default5 = new module_11459.default();
  unshift(_default5);
  return result;
}
function createConfiguration(flag) {
  let items;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = true;
  }
  const obj = { parsers: items, refiners: [] };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11309.default(), , , , ];
  new module_11309.default();
  items[1] = new module_11297.default(flag2);
  new module_11297.default(flag2);
  items[2] = new module_11457.default();
  new module_11457.default();
  items[3] = new module_11455.default();
  new module_11455.default();
  items[4] = new module_11458.default();
  new module_11458.default();
  return includeCommonConfiguration(obj, flag);
}
const module_11297 = fn(_mod11297);
const module_11309 = fn(_mod11309);
const module_11455 = fn(_mod11455);
const module_11457 = fn(_mod11457);
const module_11458 = fn(_mod11458);
const module_11459 = fn(_mod11459);
const chrono = new require("module_11264").Chrono(createCasualConfiguration());
const obj7 = { parsers: items, refiners: [] };
let includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
const _default = new module_11309.default();
items = [_default, , , , ];
const _default1 = new module_11297.default(true);
items[1] = _default1;
const _default2 = new module_11457.default();
items[2] = _default2;
const _default3 = new module_11455.default();
items[3] = _default3;
const _default4 = new module_11458.default();
items[4] = _default4;
const chrono1 = new Chrono(includeCommonConfiguration(obj7, true));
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
