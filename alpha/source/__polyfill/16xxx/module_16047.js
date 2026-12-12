// Module ID: 16047
// Function ID: 16048
// Dependencies: [16043, 16044, 16041, 16045, 16042, 16046]

// Module 16047
import _mod16041 from "module_16041" /* 16041 */;
import _mod16042 from "module_16042" /* 16042 */;
import _mod16043 from "module_16043" /* 16043 */;
import _mod16044 from "module_16044" /* 16044 */;
import _mod16045 from "module_16045" /* 16045 */;
import _mod16046 from "module_16046" /* 16046 */;


export default function(version, arg1, version2, arg3) {
  let tmp13;
  let tmp13Result;
  switch (arg1) {
    case "===":
    {
      let version3 = version;
      if (typeof version === "object") {
        version3 = version.version;
      }
      let version4 = version2;
      if (typeof version2 === "object") {
        version4 = version2.version;
      }
      return version3 === version4;
    }
    case "!==":
    {
      if (typeof version === "object") {
        const versionValue = version.version;
      }
      if (typeof version2 === "object") {
        version2 = version2.version;
      }
      return version !== version2;
    }
    case "":
    {
      tmp13 = _mod16043;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "=":
    {
      tmp13 = _mod16043;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "==":
    {
      tmp13 = _mod16043;
      tmp13Result = tmp13(version, version2, arg3);
      return tmp13Result;
    }
    case "!=":
    {
      return _mod16044(version, version2, arg3);
    }
    case ">":
    {
      return _mod16041(version, version2, arg3);
    }
    case ">=":
    {
      return _mod16045(version, version2, arg3);
    }
    case "<":
    {
      return _mod16042(version, version2, arg3);
    }
    case "<=":
    {
      return _mod16046(version, version2, arg3);
    }
    default:
    {
      const _TypeError = TypeError;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const typeError = new TypeError("Invalid operator: " + arg1);
      throw typeError;
    }
  }
};
