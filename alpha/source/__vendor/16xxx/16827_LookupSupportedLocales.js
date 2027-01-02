// Module ID: 16827
// Function ID: 16828
// Name: LookupSupportedLocales
// Dependencies: [16828, 16839, 16840]
// Exports: match

// Module 16827 (LookupSupportedLocales)
import _mod16839 from "module_16839" /* 16839 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16839.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16840").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
