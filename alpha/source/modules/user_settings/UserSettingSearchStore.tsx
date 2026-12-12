// Module ID: 16729
// Function ID: 16730
// Name: UserSettingSearchStore
// Dependencies: [5830, 2]

// Module 16729 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5830 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
