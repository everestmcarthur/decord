// Module ID: 11982
// Function ID: 11983
// Dependencies: [11983, 11985, 11986, 11987, 11988, 11989, 11990, 11910, 11917, 11919, 11991, 11992, 11956, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11982
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11956 from "module_11956" /* 11956 */;
import _mod11983 from "module_11983" /* 11983 */;
import _mod11985 from "module_11985" /* 11985 */;
import _mod11986 from "module_11986" /* 11986 */;
import _mod11987 from "module_11987" /* 11987 */;
import _mod11988 from "module_11988" /* 11988 */;
import _mod11989 from "module_11989" /* 11989 */;
import _mod11990 from "module_11990" /* 11990 */;
import _mod11991 from "module_11991" /* 11991 */;
import _mod11992 from "module_11992" /* 11992 */;
import { Chrono } from "module_11910" /* 11910 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11983.default(), , , , ];
  new module_11983.default();
  items[1] = new module_11987.default();
  new module_11987.default();
  items[2] = new module_11992.default();
  new module_11992.default();
  items[3] = new module_11988.default();
  new module_11988.default();
  items[4] = new module_11989.default();
  new module_11989.default();
  items1 = [new module_11991.default(), , ];
  new module_11991.default();
  items1[1] = new module_11990.default();
  new module_11990.default();
  items1[2] = new module_11985.default();
  new module_11985.default();
  const result = includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11956.default));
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
  const _default = new module_11986.default();
  unshift(_default);
  return tmp;
}
const module_11983 = fn(_mod11983);
const module_11985 = fn(_mod11985);
const module_11986 = fn(_mod11986);
const module_11987 = fn(_mod11987);
const module_11988 = fn(_mod11988);
const module_11989 = fn(_mod11989);
const module_11990 = fn(_mod11990);
const module_11991 = fn(_mod11991);
const module_11992 = fn(_mod11992);
const module_11956 = fn(_mod11956);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11986.default();
unshift(_default);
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
