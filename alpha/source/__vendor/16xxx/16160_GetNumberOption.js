// Module ID: 16160
// Function ID: 16161
// Name: GetNumberOption
// Dependencies: [16161]
// Exports: GetNumberOption

// Module 16160 (GetNumberOption)
import DefaultNumberOption from "DefaultNumberOption" /* 16161 */;


export function GetNumberOption(result1, minimumIntegerDigits, minimumSignificantDigits, arg3, arg4) {
  return DefaultNumberOption.DefaultNumberOption(result1[minimumIntegerDigits], minimumSignificantDigits, arg3, arg4);
}
