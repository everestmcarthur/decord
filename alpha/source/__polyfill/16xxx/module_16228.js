// Module ID: 16228
// Function ID: 16229
// Dependencies: []
// Exports: shouldPolyfill

// Module 16228

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
