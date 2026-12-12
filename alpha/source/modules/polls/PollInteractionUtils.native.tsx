// Module ID: 12102
// Function ID: 12103
// Name: PollInteractionUtils
// Dependencies: [5670, 12103, 2125, 2]
// Exports: showVotesForAnswer

// Module 12102 (PollInteractionUtils)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollInteractionUtils.native.tsx");

export function showVotesForAnswer(message) {
  message = message.message;
  const initialAnswerId = message.initialAnswerId;
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { channelId: message.channel_id, messageId: message.id, initialAnswerId };
  obj.openLazy(asyncRequire(12103, dependencyMap.paths), "PollVotesActionSheet", obj2);
}
