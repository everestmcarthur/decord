// Module ID: 12601
// Function ID: 12602
// Name: useIsParentExperience
// Dependencies: [8407, 8344, 2]
// Exports: default

// Module 12601 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8344 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8407 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useIsParentExperience.tsx");

export default function useIsParentExperience() {
  let hasActiveTeenLinks = useIsInAdultAgeGroupDefault();
  const obj = useUserLinks;
  if (!hasActiveTeenLinks) {
    hasActiveTeenLinks = obj.useHasActiveTeenLinks();
  }
  return hasActiveTeenLinks;
};
