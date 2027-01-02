// Module ID: 11993
// Function ID: 11994
// Dependencies: [11910, 11917, 11919, 11943, 11994, 11996, 11997, 11998, 11999, 12000, 12001, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11993
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11994 from "module_11994" /* 11994 */;
import _mod11996 from "module_11996" /* 11996 */;
import _mod11997 from "module_11997" /* 11997 */;
import _mod11998 from "module_11998" /* 11998 */;
import _mod11999 from "module_11999" /* 11999 */;
import _mod12000 from "module_12000" /* 12000 */;
import _mod12001 from "module_12001" /* 12001 */;
import { Chrono } from "module_11910" /* 11910 */;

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
  items = [new module_11943.default(flag2), , , ];
  new module_11943.default(flag2);
  items[1] = new module_11994.default();
  new module_11994.default();
  items[2] = new module_11996.default();
  new module_11996.default();
  items[3] = new module_11999.default();
  new module_11999.default();
  items1 = [new module_11997.default(), ];
  new module_11997.default();
  items1[1] = new module_11998.default();
  new module_11998.default();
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
  const _default = new module_12000.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_12001.default();
  push2(_default1);
  return tmp;
}
const module_11943 = fn(_mod11943);
const module_11994 = fn(_mod11994);
const module_11996 = fn(_mod11996);
const module_11997 = fn(_mod11997);
const module_11998 = fn(_mod11998);
const module_11999 = fn(_mod11999);
const module_12000 = fn(_mod12000);
const module_12001 = fn(_mod12001);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_12000.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_12001.default();
push2(_default1);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11910").Chrono(createConfiguration(true));
const Chrono_export = require("module_11910").Chrono;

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
