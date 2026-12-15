// Module ID: 10432
// Function ID: 10433
// Name: PremiumNitroNavigationStore
// Dependencies: [5895, 2]

// Module 10432 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5895 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "fileFinishedImporting" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
