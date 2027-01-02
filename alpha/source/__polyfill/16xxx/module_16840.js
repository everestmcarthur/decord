// Module ID: 16840
// Function ID: 16841
// Dependencies: [16830, 16833]
// Exports: LookupSupportedLocales

// Module 16840
import _mod16830 from "module_16830" /* 16830 */;
import BestAvailableLocale from "BestAvailableLocale" /* 16833 */;


export function LookupSupportedLocales(arg0, arg1) {
  let num;
  const items = [];
  for (let num = 0; num < arg1.length; num = num + 1) {
    let str = arg1[num];
    let replaced = str.replace(_mod16830.UNICODE_EXTENSION_SEQUENCE_REGEX, "");
    let BestAvailableLocaleResult = BestAvailableLocale.BestAvailableLocale(arg0, replaced);
    if (BestAvailableLocaleResult) {
      let arr = items.push(BestAvailableLocaleResult);
    }
  }
  return items;
}
