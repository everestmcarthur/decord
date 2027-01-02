// Module ID: 16819
// Function ID: 16820
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16819 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
