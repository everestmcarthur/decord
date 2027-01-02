// Module ID: 20904
// Function ID: 20905
// Name: PollsInteractionManager
// Dependencies: [12511, 7786, 2]

// Module 20904 (PollsInteractionManager)
import PollsInteractionStore from "PollsInteractionStore" /* 12511 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7786 */;
import size from "module_2" /* 2 */;

const clearAllPollState = PollsInteractionStore.clearAllPollState;
class PollsInteractionManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.actions = {
      LOGOUT() {
        return clearAllPollState();
      }
    };
    return applyArgumentsResult;
  }
}
const pollsInteractionManager = new PollsInteractionManager();
const result = size.fileFinishedImporting("modules/polls/PollsInteractionManager.tsx");

export default pollsInteractionManager;
