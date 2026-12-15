// Module ID: 16287
// Function ID: 16288
// Name: LookupSupportedLocales
// Dependencies: [16288, 16299, 16300]
// Exports: match

// Module 16287 (LookupSupportedLocales)
import _mod16299 from "module_16299" /* 16299 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16299.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  const obj = { localeMatcher: str };
  return ResolveLocale(arg1, result, obj, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16300").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
