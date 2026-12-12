// Module ID: 11144
// Function ID: 11145
// Name: showEmojiActionSheet
// Dependencies: [5670, 11145, 2125, 2]
// Exports: default

// Module 11144 (showEmojiActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5670 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/emoji/showEmojiActionSheet.tsx");

export default function showEmojiActionSheet(emojiNode) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { emojiNode };
  obj.openLazy(asyncRequire(11145, dependencyMap.paths), "MessageEmojiActionSheet", obj2, "stack");
};
