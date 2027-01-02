// Module ID: 12291
// Function ID: 12292
// Name: ChatViewWrapper
// Dependencies: [12292, 12293, 12399, 2]

// Module 12291 (ChatViewWrapper)
import ChatViewWrapperAnimatedKeyboardDefault from "ChatViewWrapperAnimatedKeyboard" /* 12293 */;
import ChatViewWrapperBaseDefault from "ChatViewWrapperBase" /* 12399 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12292 */;
import size from "module_2" /* 2 */;

let importDefaultResult;
if (AnimatedKeyboardExperiment.isAnimatedAndroidKeyboard()) {
  importDefaultResult = ChatViewWrapperAnimatedKeyboardDefault;
} else {
  importDefaultResult = ChatViewWrapperBaseDefault;
}
const result = size.fileFinishedImporting("modules/chat/native/ChatViewWrapper.tsx");

export default importDefaultResult;
