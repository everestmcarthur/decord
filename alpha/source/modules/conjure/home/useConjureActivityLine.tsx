// Module ID: 19483
// Function ID: 19484
// Name: useConjureActivityLine
// Dependencies: [7806, 504, 7807, 19243, 19262, 2]
// Exports: default

// Module 19483 (useConjureActivityLine)
import conjureChatTurns from "conjureChatTurns" /* 7807 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19243 */;
import ConjureStatusLabels from "ConjureStatusLabels" /* 19262 */;
import ConjureChatStore from "ConjureChatStore" /* 7806 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureActivityLine.tsx");

export default function useConjureActivityLine(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureChatStore];
  const items1 = [arg0];
  return obj.useStateFromStores(items, () => {
    const obj = conjureChatTurns;
    const findOpenTurnResult = obj.findOpenTurn(ConjureChatStore.getMessages(closure_0));
    let tmp5 = null;
    if (null != findOpenTurnResult) {
      const tmpResult = ConjureTimelineTree;
      let currentStepLineResult = tmpResult.currentStepLine(findOpenTurnResult.steps);
      if (currentStepLineResult == null) {
        const obj3 = { activity: ConjureChatStore.getThinkingActivity(closure_0), compacting: ConjureChatStore.isCompacting(closure_0), saving: ConjureChatStore.isSaving(closure_0) };
        const thinkingLine = ConjureStatusLabels.thinkingLine;
        ConjureStatusLabels;
        currentStepLineResult = thinkingLine(obj3);
      }
      tmp5 = currentStepLineResult;
    }
    return tmp5;
  }, items1);
};
