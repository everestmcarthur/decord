// Module ID: 11391
// Function ID: 11392
// Dependencies: [11306, 11264, 11271, 11273, 11392, 11375, 11377, 11378, 11379, 11380, 11393, 11394, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11391
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11306 from "module_11306" /* 11306 */;
import _mod11375 from "module_11375" /* 11375 */;
import _mod11377 from "module_11377" /* 11377 */;
import _mod11378 from "module_11378" /* 11378 */;
import _mod11379 from "module_11379" /* 11379 */;
import _mod11380 from "module_11380" /* 11380 */;
import _mod11392 from "module_11392" /* 11392 */;
import _mod11393 from "module_11393" /* 11393 */;
import _mod11394 from "module_11394" /* 11394 */;
import { Chrono } from "module_11264" /* 11264 */;

const require = globalThis.__r;

function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11375.default(), , , , ];
  new module_11375.default();
  items[1] = new module_11378.default();
  new module_11378.default();
  items[2] = new module_11380.default();
  new module_11380.default();
  items[3] = new module_11379.default();
  new module_11379.default();
  items[4] = new module_11377.default();
  new module_11377.default();
  items1 = [new module_11393.default(), ];
  new module_11393.default();
  items1[1] = new module_11394.default();
  new module_11394.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11306.default));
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
  const _default = new module_11392.default();
  unshift(_default);
  return tmp;
}
const module_11306 = fn(_mod11306);
const module_11392 = fn(_mod11392);
const module_11375 = fn(_mod11375);
const module_11377 = fn(_mod11377);
const module_11378 = fn(_mod11378);
const module_11379 = fn(_mod11379);
const module_11380 = fn(_mod11380);
const module_11393 = fn(_mod11393);
const module_11394 = fn(_mod11394);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11392.default();
unshift(_default);
const chrono = new Chrono(configuration);
const configuration1 = createConfiguration();
const parsers1 = configuration1.parsers;
const unshift2 = parsers1.unshift;
const _default1 = new module_11392.default();
unshift2(_default1);
const chrono2 = new Chrono(configuration1);
const chrono1 = new require("module_11264").Chrono(createConfiguration());
const Chrono_export = require("module_11264").Chrono;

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
