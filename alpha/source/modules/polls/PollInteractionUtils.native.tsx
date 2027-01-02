// Module ID: 12815
// Function ID: 12816
// Name: PollInteractionUtils
// Dependencies: [5835, 12816, 2128, 2]
// Exports: showVotesForAnswer

// Module 12815 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12816, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
