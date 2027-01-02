// Module ID: 16836
// Function ID: 16837
// Name: CanonicalizeUValue
// Dependencies: [16830]
// Exports: CanonicalizeUValue

// Module 16836 (CanonicalizeUValue)
import _mod16830 from "module_16830" /* 16830 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16830.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
