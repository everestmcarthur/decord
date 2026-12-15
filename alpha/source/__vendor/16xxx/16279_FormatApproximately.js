// Module ID: 16279
// Function ID: 16280
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16279 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
