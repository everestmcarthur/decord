// Module ID: 16282
// Function ID: 16283
// Name: FormatNumericRange
// Dependencies: [16283]
// Exports: FormatNumericRange

// Module 16282 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16283 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
