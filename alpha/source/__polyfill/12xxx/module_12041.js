// Module ID: 12041
// Function ID: 12042
// Dependencies: [12042, 12044, 12046, 12047, 12048, 12049, 12050, 12051, 12052, 12053, 12054, 11910, 11917, 11919, 11943, 12055, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12041
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod12042 from "module_12042" /* 12042 */;
import _mod12044 from "module_12044" /* 12044 */;
import _mod12046 from "module_12046" /* 12046 */;
import _mod12047 from "module_12047" /* 12047 */;
import _mod12048 from "module_12048" /* 12048 */;
import _mod12049 from "module_12049" /* 12049 */;
import _mod12050 from "module_12050" /* 12050 */;
import _mod12051 from "module_12051" /* 12051 */;
import _mod12052 from "module_12052" /* 12052 */;
import _mod12053 from "module_12053" /* 12053 */;
import _mod12054 from "module_12054" /* 12054 */;
import _mod12055 from "module_12055" /* 12055 */;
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
  items = [new module_11943.default(true), , , , , ];
  new module_11943.default(true);
  items[1] = new module_12042.default();
  new module_12042.default();
  items[2] = new module_12044.default();
  new module_12044.default();
  items[3] = new module_12053.default();
  new module_12053.default();
  items[4] = new module_12047.default(flag);
  new module_12047.default(flag);
  items[5] = new module_12048.default();
  new module_12048.default();
  items1 = [new module_12050.default(), ];
  new module_12050.default();
  items1[1] = new module_12049.default();
  new module_12049.default();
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
  const _default = new module_12051.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12052.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12046.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12054.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12055.default();
  unshift5(_default4);
  return tmp;
}
const module_12042 = fn(_mod12042);
const module_12044 = fn(_mod12044);
const module_12046 = fn(_mod12046);
const module_12047 = fn(_mod12047);
const module_12048 = fn(_mod12048);
const module_12049 = fn(_mod12049);
const module_12050 = fn(_mod12050);
const module_12051 = fn(_mod12051);
const module_12052 = fn(_mod12052);
const module_12053 = fn(_mod12053);
const module_12054 = fn(_mod12054);
const module_11943 = fn(_mod11943);
const module_12055 = fn(_mod12055);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12051.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12052.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12046.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12054.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12055.default();
unshift5(_default4);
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
