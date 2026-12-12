// Module ID: 16191
// Function ID: 16192
// Name: LookupMatcher
// Dependencies: [16192, 16195]
// Exports: LookupMatcher

// Module 16191 (LookupMatcher)
import _mod16192 from "module_16192" /* 16192 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16195 */;


export function LookupMatcher(arg0, arg1, fn) {
  const obj = { locale: fn() };
  let num = 0;
  if (0 < arg1.length) {
    const replaced = str.replace(_mod16192.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    const BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    while (!BestAvailableLocaleResult) {
      num = num + 1;
    }
    obj.locale = BestAvailableLocaleResult;
    if (arg1[num] !== replaced) {
      obj.extension = arg1[num].slice(replaced.length, arg1[num].length);
    }
    return obj;
  }
  return obj;
}
