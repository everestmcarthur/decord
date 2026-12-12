// Module ID: 16182
// Function ID: 16183
// Name: FormatNumeric
// Dependencies: [16183]
// Exports: FormatNumeric

// Module 16182 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16183 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
