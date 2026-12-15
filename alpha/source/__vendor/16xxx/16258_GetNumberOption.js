// Module ID: 16258
// Function ID: 16259
// Name: GetNumberOption
// Dependencies: [16259]
// Exports: GetNumberOption

// Module 16258 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16259 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
