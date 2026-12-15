// Module ID: 11678
// Function ID: 11679
// Name: showForLaterModal
// Dependencies: [11679, 11680, 5873, 11681, 2125, 2]
// Exports: showForLaterModal

// Module 11678 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11679 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11680 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/saved_messages/native/showForLaterModal.tsx");

export function showForLaterModal(BOOKMARK) {
  const tmp2 = dependencyMap;
  if (BOOKMARK === SavedMessagesTypes.SavedMessageSortTypes.REMINDER) {
    const tmpResult = MessageRemindersSeenStorage;
    tmpResult.markRemindersSeen();
  }
  const obj = { type: BOOKMARK };
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(11681, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
