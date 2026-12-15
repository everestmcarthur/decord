// Module ID: 13158
// Function ID: 13159
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5130, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13158 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5130 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
