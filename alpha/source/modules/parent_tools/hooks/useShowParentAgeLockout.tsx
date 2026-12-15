// Module ID: 17022
// Function ID: 17023
// Name: useShowParentAgeLockout
// Dependencies: [17020, 12685, 8476, 2]
// Exports: default

// Module 17022 (useShowParentAgeLockout)
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8476 */;
import useIsParentExperienceDefault from "useIsParentExperience" /* 12685 */;
import ParentAgeAssuranceExperimentDefault from "ParentAgeAssuranceExperiment" /* 17020 */;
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
