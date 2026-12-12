// Module ID: 16620
// Function ID: 16621
// Name: openCustomizeBadgesSheet
// Dependencies: [5670, 16621, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16620 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16621, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
