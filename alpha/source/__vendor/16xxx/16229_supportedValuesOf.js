// Module ID: 16229
// Function ID: 16230
// Name: supportedValuesOf
// Dependencies: [16230, 16232, 16234, 16236, 16238, 16240]
// Exports: supportedValuesOf

// Module 16229 (supportedValuesOf)
import _mod16230 from "module_16230" /* 16230 */;
import collations from "collations" /* 16232 */;
import _mod16234 from "module_16234" /* 16234 */;
import _mod16236 from "module_16236" /* 16236 */;
import _mod16238 from "module_16238" /* 16238 */;
import _mod16240 from "module_16240" /* 16240 */;


export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16230.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16234.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16236.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16238.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16240.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
