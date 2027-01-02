// Module ID: 12002
// Function ID: 12003
// Dependencies: [11910, 11917, 11919, 12003, 12004, 12005, 12006, 11943, 12007, 12009, 12010, 12011, 12012, 12013, 12014, 12015, 12016, 12017, 12018, 12019, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12002
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod12003 from "module_12003" /* 12003 */;
import _mod12004 from "module_12004" /* 12004 */;
import _mod12005 from "module_12005" /* 12005 */;
import _mod12006 from "module_12006" /* 12006 */;
import _mod12007 from "module_12007" /* 12007 */;
import _mod12009 from "module_12009" /* 12009 */;
import _mod12010 from "module_12010" /* 12010 */;
import _mod12011 from "module_12011" /* 12011 */;
import _mod12012 from "module_12012" /* 12012 */;
import _mod12013 from "module_12013" /* 12013 */;
import _mod12014 from "module_12014" /* 12014 */;
import _mod12015 from "module_12015" /* 12015 */;
import _mod12016 from "module_12016" /* 12016 */;
import _mod12017 from "module_12017" /* 12017 */;
import _mod12018 from "module_12018" /* 12018 */;
import _mod12019 from "module_12019" /* 12019 */;

const require = globalThis.__r;

function createConfiguration(flag) {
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
  items = [new module_11943.default(flag2), , , , , , , , , ];
  new module_11943.default(flag2);
  items[1] = new module_12007.default();
  new module_12007.default();
  items[2] = new module_12010.default();
  new module_12010.default();
  items[3] = new module_12011.default();
  new module_12011.default();
  items[4] = new module_12009.default();
  new module_12009.default();
  items[5] = new module_12014.default();
  new module_12014.default();
  items[6] = new module_12012.default();
  new module_12012.default();
  items[7] = new module_12013.default(flag);
  new module_12013.default(flag);
  items[8] = new module_12018.default(flag);
  new module_12018.default(flag);
  items[9] = new module_12019.default(flag);
  new module_12019.default(flag);
  items1 = [new module_12004.default(), ];
  new module_12004.default();
  items1[1] = new module_12003.default();
  new module_12003.default();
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
  const _default = new module_12005.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12006.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12015.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12011.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12017.default();
  unshift5(_default4);
  const parsers5 = tmp.parsers;
  const unshift6 = parsers5.unshift;
  const _default5 = new module_12016.default();
  unshift6(_default5);
  return tmp;
}
const module_12003 = fn(_mod12003);
const module_12004 = fn(_mod12004);
const module_12005 = fn(_mod12005);
const module_12006 = fn(_mod12006);
const module_11943 = fn(_mod11943);
const module_12007 = fn(_mod12007);
const module_12009 = fn(_mod12009);
const module_12010 = fn(_mod12010);
const module_12011 = fn(_mod12011);
const module_12012 = fn(_mod12012);
const module_12013 = fn(_mod12013);
const module_12014 = fn(_mod12014);
const module_12015 = fn(_mod12015);
const module_12016 = fn(_mod12016);
const module_12017 = fn(_mod12017);
const module_12018 = fn(_mod12018);
const module_12019 = fn(_mod12019);
const chrono = new require("module_11910").Chrono(createCasualConfiguration());
const chrono1 = new require("module_11910").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11910").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
