// Module ID: 16820
// Function ID: 16821
// Name: FormatNumeric
// Dependencies: [16821]
// Exports: FormatNumeric

// Module 16820 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16821 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
