// Module ID: 12056
// Function ID: 12057
// Dependencies: [11910, 11917, 11919, 11943, 12057, 12059, 12060, 12061, 12062, 12063, 12064, 12065, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12056
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod12057 from "module_12057" /* 12057 */;
import _mod12059 from "module_12059" /* 12059 */;
import _mod12060 from "module_12060" /* 12060 */;
import _mod12061 from "module_12061" /* 12061 */;
import _mod12062 from "module_12062" /* 12062 */;
import _mod12063 from "module_12063" /* 12063 */;
import _mod12064 from "module_12064" /* 12064 */;
import _mod12065 from "module_12065" /* 12065 */;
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
  items = [new module_11943.default(flag2), , , , ];
  new module_11943.default(flag2);
  items[1] = new module_12057.default();
  new module_12057.default();
  items[2] = new module_12059.default();
  new module_12059.default();
  items[3] = new module_12062.default();
  new module_12062.default();
  items[4] = new module_12065.default();
  new module_12065.default();
  items1 = [new module_12060.default(), ];
  new module_12060.default();
  items1[1] = new module_12061.default();
  new module_12061.default();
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
  const _default = new module_12063.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_12064.default();
  push2(_default1);
  return tmp;
}
const module_11943 = fn(_mod11943);
const module_12057 = fn(_mod12057);
const module_12059 = fn(_mod12059);
const module_12060 = fn(_mod12060);
const module_12061 = fn(_mod12061);
const module_12062 = fn(_mod12062);
const module_12063 = fn(_mod12063);
const module_12064 = fn(_mod12064);
const module_12065 = fn(_mod12065);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_12063.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_12064.default();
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
