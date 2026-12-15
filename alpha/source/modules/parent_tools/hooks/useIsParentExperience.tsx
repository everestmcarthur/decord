// Module ID: 12685
// Function ID: 12686
// Name: useIsParentExperience
// Dependencies: [8476, 8412, 2]
// Exports: default

// Module 12685 (useIsParentExperience)
import useUserLinks from "useUserLinks" /* 8412 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8476 */;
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
