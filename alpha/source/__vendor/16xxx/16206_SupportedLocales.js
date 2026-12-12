// Module ID: 16206
// Function ID: 16207
// Name: SupportedLocales
// Dependencies: [16155, 16162, 16189]
// Exports: SupportedLocales

// Module 16206 (SupportedLocales)
import ToString from "ToString" /* 16155 */;
import GetOption from "GetOption" /* 16162 */;
import LookupSupportedLocales from "LookupSupportedLocales" /* 16189 */;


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
