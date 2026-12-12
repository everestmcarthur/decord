// Module ID: 18260
// Function ID: 18261
// Name: showPushNotificationPromptModal
// Dependencies: [13404, 13729, 5808, 18261, 2125, 13411, 2]
// Exports: showPushNotificationPromptModal

// Module 18260 (showPushNotificationPromptModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5808 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13404 */;
import NUFConstants from "NUFConstants" /* 13729 */;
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
  obj.pushLazy(onComplete(2125)(18261, dependencyMap.paths), obj2, closure_4);
  const obj3 = onComplete(13411);
  const result = obj3.setPushPermissionState(PermissionStateType.PROMPT_SEEN);
}
