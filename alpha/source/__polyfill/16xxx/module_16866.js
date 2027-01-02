// Module ID: 16866
// Function ID: 16867
// Dependencies: []
// Exports: shouldPolyfill

// Module 16866

export function shouldPolyfill() {
  return !("supportedValuesOf" in Intl);
}
