// Module ID: 10360
// Function ID: 10361
// Name: PremiumNitroNavigationStore
// Dependencies: [5830, 2]

// Module 10360 (PremiumNitroNavigationStore)
import ZustandStore from "ZustandStore" /* 5830 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ scrollToSectionId: "fill" }));
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumNitroNavigationStore.tsx");

export default zustandStore;
export const NitroHomeSectionId = { REFERRAL_PROGRAM: "referralProgram" };
