// Module ID: 12036
// Function ID: 12037
// Dependencies: [11952, 11910, 11917, 11919, 12027, 12028, 12030, 12031, 12032, 12033, 12034, 12035, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12036
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod12027 from "module_12027" /* 12027 */;
import _mod12028 from "module_12028" /* 12028 */;
import _mod12030 from "module_12030" /* 12030 */;
import _mod12031 from "module_12031" /* 12031 */;
import _mod12032 from "module_12032" /* 12032 */;
import _mod12033 from "module_12033" /* 12033 */;
import _mod12034 from "module_12034" /* 12034 */;
import _mod12035 from "module_12035" /* 12035 */;
import { Chrono } from "module_11910" /* 11910 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12028.default(), , , , ];
  new module_12028.default();
  items[1] = new module_12031.default();
  new module_12031.default();
  items[2] = new module_12033.default();
  new module_12033.default();
  items[3] = new module_12032.default();
  new module_12032.default();
  items[4] = new module_12030.default();
  new module_12030.default();
  items1 = [new module_12034.default(), ];
  new module_12034.default();
  items1[1] = new module_12035.default();
  new module_12035.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11952.default));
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
  const tmp = createConfiguration();
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_12027.default();
  unshift(_default);
  return tmp;
}
const module_11952 = fn(_mod11952);
const module_12027 = fn(_mod12027);
const module_12028 = fn(_mod12028);
const module_12030 = fn(_mod12030);
const module_12031 = fn(_mod12031);
const module_12032 = fn(_mod12032);
const module_12033 = fn(_mod12033);
const module_12034 = fn(_mod12034);
const module_12035 = fn(_mod12035);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12027.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_12027.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11910").Chrono(createConfiguration());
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
export const hant = chrono;
export const casual = chrono2;
export const strict = chrono1;
