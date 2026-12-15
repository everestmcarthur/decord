// Module ID: 11231
// Function ID: 11232
// Name: showEmojiActionSheet
// Dependencies: [5735, 11232, 2125, 2]
// Exports: default

// Module 11231 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5735 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11232, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
