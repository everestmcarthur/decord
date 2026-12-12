// Module ID: 11347
// Function ID: 11348
// Dependencies: [11264, 11271, 11273, 11297, 11348, 11350, 11351, 11352, 11353, 11354, 11355, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11347
import _mod11297 from "module_11297" /* 11297 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11348 from "module_11348" /* 11348 */;
import _mod11350 from "module_11350" /* 11350 */;
import _mod11351 from "module_11351" /* 11351 */;
import _mod11352 from "module_11352" /* 11352 */;
import _mod11353 from "module_11353" /* 11353 */;
import _mod11354 from "module_11354" /* 11354 */;
import _mod11355 from "module_11355" /* 11355 */;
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
  items = [new module_11297.default(flag2), , , ];
  new module_11297.default(flag2);
  items[1] = new module_11348.default();
  new module_11348.default();
  items[2] = new module_11350.default();
  new module_11350.default();
  items[3] = new module_11353.default();
  new module_11353.default();
  items1 = [new module_11351.default(), ];
  new module_11351.default();
  items1[1] = new module_11352.default();
  new module_11352.default();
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
  const _default = new module_11354.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11355.default();
  push2(_default1);
  return tmp;
}
const module_11297 = fn(_mod11297);
const module_11348 = fn(_mod11348);
const module_11350 = fn(_mod11350);
const module_11351 = fn(_mod11351);
const module_11352 = fn(_mod11352);
const module_11353 = fn(_mod11353);
const module_11354 = fn(_mod11354);
const module_11355 = fn(_mod11355);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11354.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11355.default();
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
