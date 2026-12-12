// Module ID: 16189
// Function ID: 16190
// Name: LookupSupportedLocales
// Dependencies: [16190, 16201, 16202]
// Exports: match

// Module 16189 (LookupSupportedLocales)
import _mod16201 from "module_16201" /* 16201 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16201.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16202").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
