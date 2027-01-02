// Module ID: 12081
// Function ID: 12082
// Name: casual
// Dependencies: [12082, 12084, 12085, 12086, 12087, 12088, 12089, 12090, 12091, 12092, 12093, 12094, 12095, 12096, 12097, 11943, 12098, 12099, 11910, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12081 (casual)
import _mod11910 from "module_11910" /* 11910 */;
import _mod11943 from "module_11943" /* 11943 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod12082 from "module_12082" /* 12082 */;
import _mod12084 from "module_12084" /* 12084 */;
import _mod12085 from "module_12085" /* 12085 */;
import _mod12086 from "module_12086" /* 12086 */;
import _mod12087 from "module_12087" /* 12087 */;
import _mod12088 from "module_12088" /* 12088 */;
import _mod12089 from "module_12089" /* 12089 */;
import _mod12090 from "module_12090" /* 12090 */;
import _mod12091 from "module_12091" /* 12091 */;
import _mod12092 from "module_12092" /* 12092 */;
import _mod12093 from "module_12093" /* 12093 */;
import _mod12094 from "module_12094" /* 12094 */;
import _mod12095 from "module_12095" /* 12095 */;
import _mod12096 from "module_12096" /* 12096 */;
import _mod12097 from "module_12097" /* 12097 */;
import _mod12098 from "module_12098" /* 12098 */;
import _mod12099 from "module_12099" /* 12099 */;

function createConfiguration(flag, arg1) {
  let items;
  let items1;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = arg1;
  if (arg1 === undefined) {
    flag2 = false;
  }
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_11943.default(flag2), , , , , , , , , ];
  new module_11943.default(flag2);
  items[1] = new module_12082.default();
  new module_12082.default();
  items[2] = new module_12084.default();
  new module_12084.default();
  items[3] = new module_12085.default();
  new module_12085.default();
  items[4] = new module_12096.default();
  new module_12096.default();
  items[5] = new module_12087.default();
  new module_12087.default();
  items[6] = new module_12088.default();
  new module_12088.default();
  items[7] = new module_12089.default(flag);
  new module_12089.default(flag);
  items[8] = new module_12090.default(flag);
  new module_12090.default(flag);
  items[9] = new module_12091.default(flag);
  new module_12091.default(flag);
  items1 = [new module_12099.default(), , ];
  new module_12099.default();
  items1[1] = new module_12093.default();
  new module_12093.default();
  items1[2] = new module_12092.default();
  new module_12092.default();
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
    flag = false;
  }
  const tmp = createConfiguration(false, flag);
  const parsers = tmp.parsers;
  const unshift = parsers.unshift;
  const _default = new module_12094.default();
  unshift(_default);
  const parsers1 = tmp.parsers;
  const unshift2 = parsers1.unshift;
  const _default1 = new module_12095.default();
  unshift2(_default1);
  const parsers2 = tmp.parsers;
  const unshift3 = parsers2.unshift;
  const _default2 = new module_12086.default();
  unshift3(_default2);
  const parsers3 = tmp.parsers;
  const unshift4 = parsers3.unshift;
  const _default3 = new module_12097.default();
  unshift4(_default3);
  const parsers4 = tmp.parsers;
  const unshift5 = parsers4.unshift;
  const _default4 = new module_12098.default();
  unshift5(_default4);
  return tmp;
}
const module_12082 = fn(_mod12082);
const module_12084 = fn(_mod12084);
const module_12085 = fn(_mod12085);
const module_12086 = fn(_mod12086);
const module_12087 = fn(_mod12087);
const module_12088 = fn(_mod12088);
const module_12089 = fn(_mod12089);
const module_12090 = fn(_mod12090);
const module_12091 = fn(_mod12091);
const module_12092 = fn(_mod12092);
const module_12093 = fn(_mod12093);
const module_12094 = fn(_mod12094);
const module_12095 = fn(_mod12095);
const module_12096 = fn(_mod12096);
const module_12097 = fn(_mod12097);
const module_11943 = fn(_mod11943);
const module_12098 = fn(_mod12098);
const module_12099 = fn(_mod12099);
const Chrono = _mod11910.Chrono;
const configuration = createConfiguration(false, false);
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12094.default();
unshift(_default);
let parsers1 = configuration.parsers;
let unshift2 = parsers1.unshift;
let _default1 = new module_12095.default();
unshift2(_default1);
let parsers2 = configuration.parsers;
let unshift3 = parsers2.unshift;
let _default2 = new module_12086.default();
unshift3(_default2);
let parsers3 = configuration.parsers;
let unshift4 = parsers3.unshift;
let _default3 = new module_12097.default();
unshift4(_default3);
let parsers4 = configuration.parsers;
let unshift5 = parsers4.unshift;
let _default4 = new module_12098.default();
unshift5(_default4);
const chrono = new Chrono(configuration);
const chrono1 = new _mod11910.Chrono(createConfiguration(true, false));
const chrono2 = new _mod11910.Chrono(createConfiguration(false, true));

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
export const casual = chrono;
export const strict = chrono1;
export const GB = chrono2;
