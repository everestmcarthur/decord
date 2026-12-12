// Module ID: 12287
// Function ID: 12288
// Name: closeCustomKeyboard
// Dependencies: [5826, 2]
// Exports: default

// Module 12287 (closeCustomKeyboard)
import ChatInputUtils from "ChatInputUtils" /* 5826 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/activities/utils/closeCustomKeyboard.native.tsx");

export default function closeCustomKeyboard(id) {
  const obj = ChatInputUtils;
  const bestActiveInputForChannelId = obj.getBestActiveInputForChannelId(id);
  if (bestActiveInputForChannelId != null) {
    bestActiveInputForChannelId.closeCustomKeyboard();
  }
};
