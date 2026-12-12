// Module ID: 16202
// Function ID: 16203
// Dependencies: [16192, 16195]
// Exports: LookupSupportedLocales

// Module 16202
import _mod16192 from "module_16192" /* 16192 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16195 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16192.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
