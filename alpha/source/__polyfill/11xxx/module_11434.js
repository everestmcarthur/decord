// Module ID: 11434
// Function ID: 11435
// Dependencies: [11351, 11358, 11360, 11384, 11435, 11437, 11438, 11439, 11440, 11441, 11442, 11391]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11434
import _mod11384 from "module_11384" /* 11384 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11391 */;
import _mod11435 from "module_11435" /* 11435 */;
import _mod11437 from "module_11437" /* 11437 */;
import _mod11438 from "module_11438" /* 11438 */;
import _mod11439 from "module_11439" /* 11439 */;
import _mod11440 from "module_11440" /* 11440 */;
import _mod11441 from "module_11441" /* 11441 */;
import _mod11442 from "module_11442" /* 11442 */;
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
  items = [new module_11384.default(flag2), , , ];
  new module_11384.default(flag2);
  items[1] = new module_11435.default();
  new module_11435.default();
  items[2] = new module_11437.default();
  new module_11437.default();
  items[3] = new module_11440.default();
  new module_11440.default();
  items1 = [new module_11438.default(), ];
  new module_11438.default();
  items1[1] = new module_11439.default();
  new module_11439.default();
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
  const _default = new module_11441.default();
  push(_default);
  const parsers1 = tmp.parsers;
  const push2 = parsers1.push;
  const _default1 = new module_11442.default();
  push2(_default1);
  return tmp;
}
const module_11384 = fn(_mod11384);
const module_11435 = fn(_mod11435);
const module_11437 = fn(_mod11437);
const module_11438 = fn(_mod11438);
const module_11439 = fn(_mod11439);
const module_11440 = fn(_mod11440);
const module_11441 = fn(_mod11441);
const module_11442 = fn(_mod11442);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let push = parsers.push;
let _default = new module_11441.default();
push(_default);
let parsers1 = configuration.parsers;
let push2 = parsers1.push;
let _default1 = new module_11442.default();
push2(_default1);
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
