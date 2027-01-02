// Module ID: 12037
// Function ID: 12038
// Dependencies: [11952, 11910, 11917, 11919, 12038, 12021, 12023, 12024, 12025, 12026, 12039, 12040, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12037
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod12021 from "module_12021" /* 12021 */;
import _mod12023 from "module_12023" /* 12023 */;
import _mod12024 from "module_12024" /* 12024 */;
import _mod12025 from "module_12025" /* 12025 */;
import _mod12026 from "module_12026" /* 12026 */;
import _mod12038 from "module_12038" /* 12038 */;
import _mod12039 from "module_12039" /* 12039 */;
import _mod12040 from "module_12040" /* 12040 */;
import { Chrono } from "module_11910" /* 11910 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12021.default(), , , , ];
  new module_12021.default();
  items[1] = new module_12024.default();
  new module_12024.default();
  items[2] = new module_12026.default();
  new module_12026.default();
  items[3] = new module_12025.default();
  new module_12025.default();
  items[4] = new module_12023.default();
  new module_12023.default();
  items1 = [new module_12039.default(), ];
  new module_12039.default();
  items1[1] = new module_12040.default();
  new module_12040.default();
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
  const _default = new module_12038.default();
  unshift(_default);
  return tmp;
}
const module_11952 = fn(_mod11952);
const module_12038 = fn(_mod12038);
const module_12021 = fn(_mod12021);
const module_12023 = fn(_mod12023);
const module_12024 = fn(_mod12024);
const module_12025 = fn(_mod12025);
const module_12026 = fn(_mod12026);
const module_12039 = fn(_mod12039);
const module_12040 = fn(_mod12040);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12038.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_12038.default();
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
