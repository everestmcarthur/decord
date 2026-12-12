// Module ID: 11323
// Function ID: 11324
// Dependencies: [11264, 11271, 11273, 11324, 11325, 11297, 11326, 11327, 11328, 11329, 11331, 11332, 11333, 11334, 11335, 11304]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11323
import _mod11297 from "module_11297" /* 11297 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11304 */;
import _mod11324 from "module_11324" /* 11324 */;
import _mod11325 from "module_11325" /* 11325 */;
import _mod11326 from "module_11326" /* 11326 */;
import _mod11327 from "module_11327" /* 11327 */;
import _mod11328 from "module_11328" /* 11328 */;
import _mod11329 from "module_11329" /* 11329 */;
import _mod11331 from "module_11331" /* 11331 */;
import _mod11332 from "module_11332" /* 11332 */;
import _mod11333 from "module_11333" /* 11333 */;
import _mod11334 from "module_11334" /* 11334 */;
import _mod11335 from "module_11335" /* 11335 */;
import { Chrono } from "module_11264" /* 11264 */;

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
  items = [new module_11297.default(flag2), , , , , , ];
  new module_11297.default(flag2);
  items[1] = new module_11332.default();
  new module_11332.default();
  items[2] = new module_11326.default();
  new module_11326.default();
  items[3] = new module_11331.default();
  new module_11331.default();
  items[4] = new module_11333.default();
  new module_11333.default();
  items[5] = new module_11334.default();
  new module_11334.default();
  items[6] = new module_11329.default();
  new module_11329.default();
  items1 = [new module_11327.default(), ];
  new module_11327.default();
  items1[1] = new module_11328.default();
  new module_11328.default();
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
  const _default = new module_11324.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11325.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11335.default();
  unshift3(_default2);
  return tmp;
}
const module_11324 = fn(_mod11324);
const module_11325 = fn(_mod11325);
const module_11297 = fn(_mod11297);
const module_11326 = fn(_mod11326);
const module_11327 = fn(_mod11327);
const module_11328 = fn(_mod11328);
const module_11329 = fn(_mod11329);
const module_11331 = fn(_mod11331);
const module_11332 = fn(_mod11332);
const module_11333 = fn(_mod11333);
const module_11334 = fn(_mod11334);
const module_11335 = fn(_mod11335);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11324.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11325.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11335.default();
unshift3(_default2);
const chrono = new Chrono(configuration);
const chrono1 = new require("module_11264").Chrono(createConfiguration(true));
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
export const casual = chrono;
export const strict = chrono1;
