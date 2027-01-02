// Module ID: 13303
// Function ID: 13304
// Name: useAgeSpecificText
// Dependencies: [13304, 2]
// Exports: useAgeSpecificText

// Module 13303 (useAgeSpecificText)
import useIsParentExperienceDefault from "useIsParentExperience" /* 13304 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useAgeSpecificText.tsx");

export function useAgeSpecificText(stringResult, intl2) {
  let tmp = stringResult;
  if (useIsParentExperienceDefault()) {
    tmp = intl2;
  }
  return tmp;
}
