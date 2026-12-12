// Module ID: 11410
// Function ID: 11411
// Dependencies: [11264, 11271, 11273, 11297, 11411, 11413, 11414, 11415, 11416, 11417, 11418, 11419, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11410
import _mod11297 from "module_11297" /* 11297 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11411 from "module_11411" /* 11411 */;
import _mod11413 from "module_11413" /* 11413 */;
import _mod11414 from "module_11414" /* 11414 */;
import _mod11415 from "module_11415" /* 11415 */;
import _mod11416 from "module_11416" /* 11416 */;
import _mod11417 from "module_11417" /* 11417 */;
import _mod11418 from "module_11418" /* 11418 */;
import _mod11419 from "module_11419" /* 11419 */;
import { Chrono } from "module_11264" /* 11264 */;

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
  items = [new module_11297.default(flag2), , , , ];
  new module_11297.default(flag2);
  items[1] = new module_11411.default();
  new module_11411.default();
  items[2] = new module_11413.default();
  new module_11413.default();
  items[3] = new module_11416.default();
  new module_11416.default();
  items[4] = new module_11419.default();
  new module_11419.default();
  items1 = [new module_11414.default(), ];
  new module_11414.default();
  items1[1] = new module_11415.default();
  new module_11415.default();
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
  const push = parsers.push;
  const _default = new module_11417.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11418.default();
  push2(_default1);
  return tmp;
}
const module_11297 = fn(_mod11297);
const module_11411 = fn(_mod11411);
const module_11413 = fn(_mod11413);
const module_11414 = fn(_mod11414);
const module_11415 = fn(_mod11415);
const module_11416 = fn(_mod11416);
const module_11417 = fn(_mod11417);
const module_11418 = fn(_mod11418);
const module_11419 = fn(_mod11419);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11417.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11418.default();
push2(_default1);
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
