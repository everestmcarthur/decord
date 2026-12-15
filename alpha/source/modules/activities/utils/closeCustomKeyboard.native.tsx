// Module ID: 12370
// Function ID: 12371
// Name: closeCustomKeyboard
// Dependencies: [5891, 2]
// Exports: default

// Module 12370 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5891 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
