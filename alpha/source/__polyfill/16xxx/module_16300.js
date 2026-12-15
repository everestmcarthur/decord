// Module ID: 16300
// Function ID: 16301
// Dependencies: [16290, 16293]
// Exports: LookupSupportedLocales

// Module 16300
import _mod16290 from "module_16290" /* 16290 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16293 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16290.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
