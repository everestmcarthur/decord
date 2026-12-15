// Module ID: 12684
// Function ID: 12685
// Name: useAgeSpecificText
// Dependencies: [12685, 2]
// Exports: useAgeSpecificText

// Module 12684 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 12685 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
