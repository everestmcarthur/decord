// Module ID: 11957
// Function ID: 11958
// Dependencies: [11910, 11917, 11919, 11943, 11955, 11958, 11959, 11961, 11962, 11963, 11964, 11965, 11966, 11967, 11968, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 11957
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11955 from "module_11955" /* 11955 */;
import _mod11958 from "module_11958" /* 11958 */;
import _mod11959 from "module_11959" /* 11959 */;
import _mod11961 from "module_11961" /* 11961 */;
import _mod11962 from "module_11962" /* 11962 */;
import _mod11963 from "module_11963" /* 11963 */;
import _mod11964 from "module_11964" /* 11964 */;
import _mod11965 from "module_11965" /* 11965 */;
import _mod11966 from "module_11966" /* 11966 */;
import _mod11967 from "module_11967" /* 11967 */;
import _mod11968 from "module_11968" /* 11968 */;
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
  items = [new module_11955.default(), , , , , , ];
  new module_11955.default();
  items[1] = new module_11943.default(flag2);
  new module_11943.default(flag2);
  items[2] = new module_11958.default();
  new module_11958.default();
  items[3] = new module_11961.default();
  new module_11961.default();
  items[4] = new module_11966.default();
  new module_11966.default();
  items[5] = new module_11959.default();
  new module_11959.default();
  items[6] = new module_11968.default();
  new module_11968.default();
  items1 = [new module_11962.default(), ];
  new module_11962.default();
  items1[1] = new module_11963.default();
  new module_11963.default();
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
  const _default = new module_11965.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_11964.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_11967.default();
  unshift3(_default2);
  return tmp;
}
const module_11943 = fn(_mod11943);
const module_11955 = fn(_mod11955);
const module_11958 = fn(_mod11958);
const module_11959 = fn(_mod11959);
const module_11961 = fn(_mod11961);
const module_11962 = fn(_mod11962);
const module_11963 = fn(_mod11963);
const module_11964 = fn(_mod11964);
const module_11965 = fn(_mod11965);
const module_11966 = fn(_mod11966);
const module_11967 = fn(_mod11967);
const module_11968 = fn(_mod11968);
const configuration = createConfiguration(false, true);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_11965.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_11964.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_11967.default();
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
