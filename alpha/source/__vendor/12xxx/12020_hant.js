// Module ID: 12020
// Function ID: 12021
// Name: hant
// Dependencies: [11910, 11917, 11919, 11952, 12021, 12023, 12024, 12025, 12026, 12027, 12028, 12030, 12031, 12032, 12033, 12034, 12035, 12036, 12037, 11950]
// Exports: createCasualConfiguration, parse, parseDate

// Module 12020 (hant)
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _mod11952 from "module_11952" /* 11952 */;
import _mod12021 from "module_12021" /* 12021 */;
import _mod12023 from "module_12023" /* 12023 */;
import _mod12024 from "module_12024" /* 12024 */;
import _mod12025 from "module_12025" /* 12025 */;
import _mod12026 from "module_12026" /* 12026 */;
import _mod12027 from "module_12027" /* 12027 */;
import _mod12028 from "module_12028" /* 12028 */;
import _mod12030 from "module_12030" /* 12030 */;
import _mod12031 from "module_12031" /* 12031 */;
import _mod12032 from "module_12032" /* 12032 */;
import _mod12033 from "module_12033" /* 12033 */;
import _mod12034 from "module_12034" /* 12034 */;
import _mod12035 from "module_12035" /* 12035 */;
import _mod12036 from "module_12036" /* 12036 */;
import _mod12037 from "module_12037" /* 12037 */;
import { Chrono } from "module_11910" /* 11910 */;

const require = globalThis.__r;
let hasOwnProperty;

const self = this;
function createConfiguration() {
  let items;
  let items1;
  const obj = { parsers: items, refiners: items1 };
  const includeCommonConfiguration = includeCommonConfiguration2.includeCommonConfiguration;
  items = [new module_12028.default(), , , , , , , , , ];
  new module_12028.default();
  items[1] = new module_12021.default();
  new module_12021.default();
  items[2] = new module_12031.default();
  new module_12031.default();
  items[3] = new module_12024.default();
  new module_12024.default();
  items[4] = new module_12033.default();
  new module_12033.default();
  items[5] = new module_12026.default();
  new module_12026.default();
  items[6] = new module_12032.default();
  new module_12032.default();
  items[7] = new module_12025.default();
  new module_12025.default();
  items[8] = new module_12030.default();
  new module_12030.default();
  items[9] = new module_12023.default();
  new module_12023.default();
  items1 = [new module_12034.default(), ];
  new module_12034.default();
  items1[1] = new module_12035.default();
  new module_12035.default();
  const result = includeCommonConfiguration(obj);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof module_11952.default));
  return result;
}
let tmp = this && self.__createBinding;
if (!tmp) {
  let tmp2 = globalThis;
  let _Object = Object;
  tmp = Object.create ? ((arg0, __esModule, arg2, arg3) => {
    function get() {
      return __esModule[closure_1];
    }
    let closure_0 = __esModule;
    let closure_1 = arg2;
    let tmp = arg3;
    if (undefined === arg3) {
      tmp = arg2;
    }
    let ownPropertyDescriptor = Object.getOwnPropertyDescriptor(__esModule, arg2);
    let tmp3 = ownPropertyDescriptor;
    if (tmp3) {
      let tmp4;
      if ("get" in ownPropertyDescriptor) {
        tmp4 = !__esModule.__esModule;
      } else {
        tmp4 = ownPropertyDescriptor.writable || ownPropertyDescriptor.configurable;
      }
      tmp3 = !tmp4;
    }
    if (!tmp3) {
      ownPropertyDescriptor = { enumerable: true, get };
      const obj = { enumerable: true, get };
    }
    Object.defineProperty(arg0, tmp, ownPropertyDescriptor);
  }) : ((arg0, arg1, arg2, arg3) => {
    let tmp = arg3;
    if (undefined === arg3) {
      tmp = arg2;
    }
    arg0[tmp] = arg1[arg2];
  });
}
let closure_4 = tmp;
let tmp3 = self && self.__setModuleDefault;
if (!tmp3) {
  let tmp4 = globalThis;
  const _Object2 = Object;
  tmp3 = Object.create ? ((arg0, value) => {
    const obj = { enumerable: true, value };
    Object.defineProperty(arg0, "default", obj);
  }) : ((arg0, arg1) => {
    arg0.default = arg1;
  });
}
let closure_5 = tmp3;
let fn = self && self.__importStar;
if (!fn) {
  fn = function t(arg0) {
    fn = Object.getOwnPropertyNames || ((obj) => {
      const items = [];
      for (const key10005 in obj) {
        let _Object = Object;
        hasOwnProperty = Object.prototype.hasOwnProperty;
        if (!hasOwnProperty.call(obj, key10005)) {
          continue;
        } else {
          items[items.length] = key10005;
          continue;
        }
        continue;
      }
      return items;
    });
    return fn(arg0);
  };
  fn = (__esModule) => {
    const tmp = __esModule;
    if (tmp) {
      if (__esModule.__esModule) {
        return __esModule;
      }
    }
    const obj = {};
    if (null != __esModule) {
      let num;
      const arr = fn(__esModule);
      for (let num = 0; num < arr.length; num = num + 1) {
        if ("default" !== arr[num]) {
          let tmp5 = closure_4(obj, __esModule, arr[num]);
        }
      }
    }
    closure_5(obj, __esModule);
    return obj;
  };
}
const fn2 = self && self.__importDefault || ((__esModule) => {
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
  const _default = new module_12027.default();
  unshift(_default);
  return tmp;
}
const module_11952 = fn2(_mod11952);
const module_12021 = fn2(_mod12021);
const module_12023 = fn2(_mod12023);
const module_12024 = fn2(_mod12024);
const module_12025 = fn2(_mod12025);
const module_12026 = fn2(_mod12026);
const module_12027 = fn2(_mod12027);
const module_12028 = fn2(_mod12028);
const module_12030 = fn2(_mod12030);
const module_12031 = fn2(_mod12031);
const module_12032 = fn2(_mod12032);
const module_12033 = fn2(_mod12033);
const module_12034 = fn2(_mod12034);
const module_12035 = fn2(_mod12035);
const configuration = createConfiguration();
let parsers = configuration.parsers;
let unshift = parsers.unshift;
let _default = new module_12027.default();
let arr = unshift(_default);
const chrono = new Chrono(configuration);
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
export const hant = fn(_mod12036);
export const hans = fn(_mod12037);
export const casual = chrono;
export const strict = chrono1;
