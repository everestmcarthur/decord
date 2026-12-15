// Module ID: 16828
// Function ID: 16829
// Name: UserSettingSearchStore
// Dependencies: [5895, 2]

// Module 16828 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5895 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
