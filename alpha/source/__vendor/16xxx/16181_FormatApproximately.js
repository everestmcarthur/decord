// Module ID: 16181
// Function ID: 16182
// Name: FormatApproximately
// Dependencies: []
// Exports: FormatApproximately

// Module 16181 (FormatApproximately)

export function FormatApproximately(internalSlots, arr) {
  const obj = { type: "approximatelySign", value: internalSlots.dataLocaleData.numbers.symbols[internalSlots.numberingSystem].approximatelySign };
  arr.push(obj);
  return arr;
}
