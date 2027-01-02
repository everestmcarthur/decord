// Module ID: 13304
// Function ID: 13305
// Name: useIsParentExperience
// Dependencies: [8580, 8516, 2]
// Exports: default

// Module 13304 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8516 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8580 */;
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
