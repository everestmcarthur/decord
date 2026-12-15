// Module ID: 18371
// Function ID: 18372
// Name: showPushNotificationPromptModal
// Dependencies: [13492, 13817, 5873, 18372, 2125, 13499, 2]
// Exports: showPushNotificationPromptModal

// Module 18371 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13492 */;
import NUFConstants from "NUFConstants" /* 13817 */;
import size from "module_2" /* 2 */;

const PermissionStateType = PushNotificationPermissionStore.PermissionStateType;
let closure_4 = NUFConstants.NUF_NOTIFICATION_MODAL_KEY;
let result = size.fileFinishedImporting("modules/nuf/native/showPushNotificationPromptModal.tsx");

export function showPushNotificationPromptModal(onComplete) {
  onComplete = onComplete.onComplete;
  let obj = ModalActionCreatorsDefault;
  const obj2 = {
    onComplete: function closeModal() {
      const obj = ModalActionCreatorsDefault;
      obj.popWithKey(closure_4);
      onComplete();
    }
  };
  obj.pushLazy(onComplete(2125)(18372, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13499);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
