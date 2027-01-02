// Module ID: 11802
// Function ID: 11803
// Name: showEmojiActionSheet
// Dependencies: [5835, 11803, 2128, 2]
// Exports: default

// Module 11802 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11803, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
