// Module ID: 16296
// Function ID: 16297
// Name: CanonicalizeUValue
// Dependencies: [16290]
// Exports: CanonicalizeUValue

// Module 16296 (CanonicalizeUValue)
import _mod16290 from "module_16290" /* 16290 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16290.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
