// Module ID: 16326
// Function ID: 16327
// Dependencies: []
// Exports: shouldPolyfill

// Module 16326

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
