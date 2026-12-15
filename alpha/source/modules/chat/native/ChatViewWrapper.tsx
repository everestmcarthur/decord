// Module ID: 11780
// Function ID: 11781
// Name: ChatViewWrapper
// Dependencies: [11781, 11782, 11802, 2]

// Module 11780 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 11782 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 11802 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 11781 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
