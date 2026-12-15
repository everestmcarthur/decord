// Module ID: 16719
// Function ID: 16720
// Name: openCustomizeBadgesSheet
// Dependencies: [5735, 16720, 2125, 2]
// Exports: openCustomizeBadgesSheet

// Module 16719 (openCustomizeBadgesSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/badges/native/openCustomizeBadgesSheet.tsx");

export function openCustomizeBadgesSheet(analyticsLocations) {
  analyticsLocations = analyticsLocations.analyticsLocations;
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16720, dependencyMap.paths), "Customize Badges", { analyticsLocations });
}
