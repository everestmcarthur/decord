// Module ID: 17653
// Function ID: 17654
// Name: FamilyCenterAgeGroupPrefetch
// Dependencies: [8345, 8347, 2]
// Exports: prefetchFamilyCenterAgeGroup

// Module 17653 (FamilyCenterAgeGroupPrefetch)
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8347 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8345 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeGroupPrefetch.tsx");

export function prefetchFamilyCenterAgeGroup() {
  if (null == FamilyCenterStore.getAgeGroup()) {
    if (!FamilyCenterStore.isLoading()) {
      if (FamilyCenterStore.canRefetch()) {
        const obj2 = FamilyCenterActionCreatorsDefault;
        obj2.initialPageLoad();
      }
    }
  }
}
