// Module ID: 11695
// Function ID: 11696
// Name: ChatViewWrapper
// Dependencies: [11696, 11697, 11717, 2]

// Module 11695 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11697 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11717 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11696 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
