// Module ID: 16280
// Function ID: 16281
// Name: FormatNumeric
// Dependencies: [16281]
// Exports: FormatNumeric

// Module 16280 (FormatNumeric)
import PartitionNumberPattern from "PartitionNumberPattern" /* 16281 */;


export function FormatNumeric(internalSlots, isNaN) {
  const result = PartitionNumberPattern.PartitionNumberPattern(internalSlots, isNaN);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
