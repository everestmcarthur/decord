// Module ID: 16198
// Function ID: 16199
// Name: CanonicalizeUValue
// Dependencies: [16192]
// Exports: CanonicalizeUValue

// Module 16198 (CanonicalizeUValue)
import _mod16192 from "module_16192" /* 16192 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16192.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
