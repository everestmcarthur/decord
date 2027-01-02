// Module ID: 12066
// Function ID: 12067
// Dependencies: [12067, 12069, 12071, 12072, 12073, 12074, 12075, 12076, 12077, 12078, 12079, 11910, 11917, 11919, 11943, 12080, 11955, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12066
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11955 from "module_11955" /* 11955 */;
import _mod12067 from "module_12067" /* 12067 */;
import _mod12069 from "module_12069" /* 12069 */;
import _mod12071 from "module_12071" /* 12071 */;
import _mod12072 from "module_12072" /* 12072 */;
import _mod12073 from "module_12073" /* 12073 */;
import _mod12074 from "module_12074" /* 12074 */;
import _mod12075 from "module_12075" /* 12075 */;
import _mod12076 from "module_12076" /* 12076 */;
import _mod12077 from "module_12077" /* 12077 */;
import _mod12078 from "module_12078" /* 12078 */;
import _mod12079 from "module_12079" /* 12079 */;
import _mod12080 from "module_12080" /* 12080 */;
import { Chrono } from "module_11910" /* 11910 */;

const require = globalThis.__r;

function createConfiguration(flag) {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11955.default(), , , , , , ];
  new module_11955.default();
  items[1] = new module_11943.default(true);
  new module_11943.default(true);
  items[2] = new module_12067.default();
  new module_12067.default();
  items[3] = new module_12069.default();
  new module_12069.default();
  items[4] = new module_12078.default();
  new module_12078.default();
  items[5] = new module_12072.default(flag);
  new module_12072.default(flag);
  items[6] = new module_12073.default();
  new module_12073.default();
  items1 = [new module_12075.default(), ];
  new module_12075.default();
  items1[1] = new module_12074.default();
  new module_12074.default();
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
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_12076.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12077.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12071.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12079.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12080.default();
  unshift5(_default4);
  return tmp;
}
const module_12067 = fn(_mod12067);
const module_12069 = fn(_mod12069);
const module_12071 = fn(_mod12071);
const module_12072 = fn(_mod12072);
const module_12073 = fn(_mod12073);
const module_12074 = fn(_mod12074);
const module_12075 = fn(_mod12075);
const module_12076 = fn(_mod12076);
const module_12077 = fn(_mod12077);
const module_12078 = fn(_mod12078);
const module_12079 = fn(_mod12079);
const module_11943 = fn(_mod11943);
const module_12080 = fn(_mod12080);
const module_11955 = fn(_mod11955);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12076.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12077.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12071.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12079.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12080.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11910").Chrono(createConfiguration(true));
const Chrono_export = require("module_11910").Chrono;

export { createCasualConfiguration };
export { createConfiguration };
export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { Chrono_export as Chrono };
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
