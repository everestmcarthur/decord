// Module ID: 16822
// Function ID: 16823
// Name: FormatNumericRange
// Dependencies: [16823]
// Exports: FormatNumericRange

// Module 16822 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 16823 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
