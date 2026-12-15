// Module ID: 11478
// Function ID: 11479
// Dependencies: [11393, 11351, 11358, 11360, 11479, 11462, 11464, 11465, 11466, 11467, 11480, 11481, 11391]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11478
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11391 */;
import _mod11393 from "module_11393" /* 11393 */;
import _mod11462 from "module_11462" /* 11462 */;
import _mod11464 from "module_11464" /* 11464 */;
import _mod11465 from "module_11465" /* 11465 */;
import _mod11466 from "module_11466" /* 11466 */;
import _mod11467 from "module_11467" /* 11467 */;
import _mod11479 from "module_11479" /* 11479 */;
import _mod11480 from "module_11480" /* 11480 */;
import _mod11481 from "module_11481" /* 11481 */;
import { Chrono } from "module_11351" /* 11351 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11462.default(), , , , ];
  new module_11462.default();
  items[1] = new module_11465.default();
  new module_11465.default();
  items[2] = new module_11467.default();
  new module_11467.default();
  items[3] = new module_11466.default();
  new module_11466.default();
  items[4] = new module_11464.default();
  new module_11464.default();
  items1 = [new module_11480.default(), ];
  new module_11480.default();
  items1[1] = new module_11481.default();
  new module_11481.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11393.default));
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
  const _default = new module_11479.default();
  unshift(_default);
  return tmp;
}
const module_11393 = fn(_mod11393);
const module_11479 = fn(_mod11479);
const module_11462 = fn(_mod11462);
const module_11464 = fn(_mod11464);
const module_11465 = fn(_mod11465);
const module_11466 = fn(_mod11466);
const module_11467 = fn(_mod11467);
const module_11480 = fn(_mod11480);
const module_11481 = fn(_mod11481);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11479.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11479.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11351").Chrono(createConfiguration());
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
export const hans = chrono;
export const casual = chrono2;
export const strict = chrono1;
