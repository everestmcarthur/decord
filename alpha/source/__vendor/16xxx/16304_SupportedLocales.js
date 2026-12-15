// Module ID: 16304
// Function ID: 16305
// Name: SupportedLocales
// Dependencies: [16253, 16260, 16287]
// Exports: SupportedLocales

// Module 16304 (SupportedLocales)
import ToString from "ToString" /* 16253 */;
import GetOption from "GetOption" /* 16260 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16287 */;


export function SupportedLocales(arg0, arg1, arg2) {
  let str = "best fit";
  if (undefined !== arg2) {
    const ToObjectResult = ToString.ToObject(arg2);
    str = GetOption.GetOption(ToObjectResult, "localeMatcher", "string", ["lookup", "best fit"], "best fit");
  }
  if ("best fit" === str) {
    const _Array2 = Array;
    return LookupSupportedLocales.LookupSupportedLocales(Array.from(arg0), arg1);
  } else {
    const _Array = Array;
    return LookupSupportedLocales.LookupSupportedLocales(Array.from(arg0), arg1);
  }
}
