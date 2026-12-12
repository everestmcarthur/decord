// Module ID: 16923
// Function ID: 16924
// Name: useShowParentAgeLockout
// Dependencies: [16921, 12601, 8407, 2]
// Exports: default

// Module 16923 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8407 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12601 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 16921 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useShowParentAgeLockout.tsx");

export default function useShowParentAgeLockout() {
  const obj = ParentAgeAssuranceExperimentDefault;
  let enabled = obj.useConfig({ location: "family_center_age_gate" }).enabled;
  const tmp = useIsParentExperienceDefault();
  const tmp2 = useIsInAdultAgeGroupDefault();
  if (enabled) {
    enabled = tmp;
  }
  if (enabled) {
    enabled = !tmp2;
  }
  return enabled;
};
