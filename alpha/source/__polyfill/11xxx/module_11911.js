// Module ID: 11911
// Function ID: 11912
// Dependencies: [41, 42, 11912, 11922, 11923, 11924, 11925, 11926, 11927, 11929, 11930, 11931, 11934, 11937, 11939, 11940, 11942, 11943, 11944, 11945, 11946, 11947, 11948, 11949, 11950]

// Module 11911
import _mod11912 from "module_11912" /* 11912 */;
import _mod11922 from "module_11922" /* 11922 */;
import _mod11923 from "module_11923" /* 11923 */;
import _mod11924 from "module_11924" /* 11924 */;
import _mod11925 from "module_11925" /* 11925 */;
import _mod11926 from "module_11926" /* 11926 */;
import _mod11927 from "module_11927" /* 11927 */;
import _mod11929 from "module_11929" /* 11929 */;
import _mod11930 from "module_11930" /* 11930 */;
import _mod11931 from "module_11931" /* 11931 */;
import _mod11934 from "module_11934" /* 11934 */;
import _mod11937 from "module_11937" /* 11937 */;
import _mod11939 from "module_11939" /* 11939 */;
import _mod11940 from "module_11940" /* 11940 */;
import _mod11942 from "module_11942" /* 11942 */;
import _mod11943 from "module_11943" /* 11943 */;
import _mod11944 from "module_11944" /* 11944 */;
import _mod11945 from "module_11945" /* 11945 */;
import _mod11946 from "module_11946" /* 11946 */;
import _mod11947 from "module_11947" /* 11947 */;
import _mod11948 from "module_11948" /* 11948 */;
import _mod11949 from "module_11949" /* 11949 */;
import includeCommonConfiguration2 from "includeCommonConfiguration" /* 11950 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;

let fn = this;
if (this) {
  fn = this.__importDefault;
}
if (!fn) {
  fn = (__esModule) => {
    let tmp2;
    const tmp = __esModule;
    if (!tmp) {
      tmp2 = { default: __esModule };
      const obj = { default: __esModule };
    } else {
      tmp2 = __esModule;
    }
    return tmp2;
  };
}
const module_11912 = fn(_mod11912);
const module_11922 = fn(_mod11922);
const module_11923 = fn(_mod11923);
const module_11924 = fn(_mod11924);
const module_11925 = fn(_mod11925);
const module_11926 = fn(_mod11926);
const module_11927 = fn(_mod11927);
const module_11929 = fn(_mod11929);
const module_11930 = fn(_mod11930);
const module_11931 = fn(_mod11931);
const module_11934 = fn(_mod11934);
const module_11937 = fn(_mod11937);
const module_11939 = fn(_mod11939);
const module_11940 = fn(_mod11940);
const module_11942 = fn(_mod11942);
const module_11943 = fn(_mod11943);
const module_11944 = fn(_mod11944);
const module_11945 = fn(_mod11945);
const module_11946 = fn(_mod11946);
const module_11947 = fn(_mod11947);
const module_11948 = fn(_mod11948);
const module_11949 = fn(_mod11949);
class ENDefaultConfiguration {
  constructor() {
    _classCallCheck(this, ENDefaultConfiguration);
  }
}
const entry = {
  key: "createCasualConfiguration",
  value: function createCasualConfiguration() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = false;
    }
    const configuration = this.createConfiguration(false, flag);
    const parsers = configuration.parsers;
    const push = parsers.push;
    const _default = new module_11937.default();
    push(_default);
    const parsers1 = configuration.parsers;
    const push2 = parsers1.push;
    const _default1 = new module_11939.default();
    push2(_default1);
    const parsers2 = configuration.parsers;
    const push3 = parsers2.push;
    const _default2 = new module_11924.default();
    push3(_default2);
    const parsers3 = configuration.parsers;
    const push4 = parsers3.push;
    const _default3 = new module_11942.default();
    push4(_default3);
    const parsers4 = configuration.parsers;
    const push5 = parsers4.push;
    const _default4 = new module_11944.default();
    push5(_default4);
    const refiners = configuration.refiners;
    const push6 = refiners.push;
    const _default5 = new module_11949.default();
    push6(_default5);
    return configuration;
  }
};
let items = [
  entry,
  {
    key: "createConfiguration",
    value: function createConfiguration(flag) {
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
      items = [new module_11943.default(flag2), , , , , , , , ];
      new module_11943.default(flag2);
      items[1] = new module_11912.default(flag);
      new module_11912.default(flag);
      items[2] = new module_11922.default();
      new module_11922.default();
      items[3] = new module_11923.default(flag2);
      new module_11923.default(flag2);
      items[4] = new module_11940.default();
      new module_11940.default();
      items[5] = new module_11926.default();
      new module_11926.default();
      items[6] = new module_11927.default(flag);
      new module_11927.default(flag);
      items[7] = new module_11929.default(flag);
      new module_11929.default(flag);
      items[8] = new module_11930.default(flag);
      new module_11930.default(flag);
      items1 = [new module_11934.default()];
      new module_11934.default();
      const result = includeCommonConfiguration(obj, flag);
      const parsers = result.parsers;
      const unshift = parsers.unshift;
      const _default10 = new module_11925.default(flag);
      unshift(_default10);
      const refiners = result.refiners;
      const unshift2 = refiners.unshift;
      const _default11 = new module_11946.default();
      unshift2(_default11);
      const refiners1 = result.refiners;
      const unshift3 = refiners1.unshift;
      const _default12 = new module_11945.default();
      unshift3(_default12);
      const refiners2 = result.refiners;
      const unshift4 = refiners2.unshift;
      const _default13 = new module_11947.default();
      unshift4(_default13);
      const refiners3 = result.refiners;
      const push = refiners3.push;
      const _default14 = new module_11934.default();
      push(_default14);
      const refiners4 = result.refiners;
      const push2 = refiners4.push;
      const _default15 = new module_11948.default();
      push2(_default15);
      const refiners5 = result.refiners;
      const push3 = refiners5.push;
      const _default16 = new module_11931.default();
      push3(_default16);
      return result;
    }
  }
];

export default _createClass(ENDefaultConfiguration, items);
