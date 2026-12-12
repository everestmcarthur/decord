// Module ID: 9732
// Function ID: 9733
// Name: QuestHomeNavigationStore
// Dependencies: [5830, 2]

// Module 9732 (QuestHomeNavigationStore)
import ZustandStore from "ZustandStore" /* 5830 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ sort: null, filter: null, scrollToQuestId: null, scrollToSection: null }));
const result = size.fileFinishedImporting("modules/quests/QuestHomeNavigationStore.tsx");

export default zustandStore;
export const QuestHomeSection = { ORBS_ARCADE: "orbs_arcade", QUESTS: "quests" };
