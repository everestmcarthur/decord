// Module ID: 11969
// Function ID: 11970
// Dependencies: [11910, 11917, 11919, 11970, 11971, 11943, 11972, 11973, 11974, 11975, 11977, 11978, 11979, 11980, 11981, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11969
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11970 from "module_11970" /* 11970 */;
import _mod11971 from "module_11971" /* 11971 */;
import _mod11972 from "module_11972" /* 11972 */;
import _mod11973 from "module_11973" /* 11973 */;
import _mod11974 from "module_11974" /* 11974 */;
import _mod11975 from "module_11975" /* 11975 */;
import _mod11977 from "module_11977" /* 11977 */;
import _mod11978 from "module_11978" /* 11978 */;
import _mod11979 from "module_11979" /* 11979 */;
import _mod11980 from "module_11980" /* 11980 */;
import _mod11981 from "module_11981" /* 11981 */;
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
  items = [new module_11943.default(flag2), , , , , , ];
  new module_11943.default(flag2);
  items[1] = new module_11978.default();
  new module_11978.default();
  items[2] = new module_11972.default();
  new module_11972.default();
  items[3] = new module_11977.default();
  new module_11977.default();
  items[4] = new module_11979.default();
  new module_11979.default();
  items[5] = new module_11980.default();
  new module_11980.default();
  items[6] = new module_11975.default();
  new module_11975.default();
  items1 = [new module_11973.default(), ];
  new module_11973.default();
  items1[1] = new module_11974.default();
  new module_11974.default();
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
  const _default = new module_11970.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11971.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11981.default();
  unshift3(_default2);
  return tmp;
}
const module_11970 = fn(_mod11970);
const module_11971 = fn(_mod11971);
const module_11943 = fn(_mod11943);
const module_11972 = fn(_mod11972);
const module_11973 = fn(_mod11973);
const module_11974 = fn(_mod11974);
const module_11975 = fn(_mod11975);
const module_11977 = fn(_mod11977);
const module_11978 = fn(_mod11978);
const module_11979 = fn(_mod11979);
const module_11980 = fn(_mod11980);
const module_11981 = fn(_mod11981);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11970.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11971.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11981.default();
unshift3(_default2);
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
