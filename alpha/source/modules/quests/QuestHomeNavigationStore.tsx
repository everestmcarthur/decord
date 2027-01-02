// Module ID: 9931
// Function ID: 9932
// Name: QuestHomeNavigationStore
// Dependencies: [5996, 2]

// Module 9931 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5996 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
