// Module ID: 9804
// Function ID: 9805
// Name: QuestHomeNavigationStore
// Dependencies: [5895, 2]

// Module 9804 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5895 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
