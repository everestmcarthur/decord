// Module ID: 11591
// Function ID: 11592
// Name: showForLaterModal
// Dependencies: [11592, 11593, 5808, 11594, 2125, 2]
// Exports: showForLaterModal

// Module 11591 (showForLaterModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import SavedMessagesTypes from "SavedMessagesTypes" /* 11592 */;
import MessageRemindersSeenStorage from "MessageRemindersSeenStorage" /* 11593 */;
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
  obj2.pushLazy(asyncRequire(11594, tmp2.paths), obj, "for-later-modal", { presentation: "modal" });
}
