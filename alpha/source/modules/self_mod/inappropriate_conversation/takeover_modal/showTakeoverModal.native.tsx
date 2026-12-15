// Module ID: 20466
// Function ID: 20467
// Name: showTakeoverModal
// Dependencies: [11804, 11811, 5873, 18011, 2125, 2]
// Exports: showTakeoverModal

// Module 20466 (showTakeoverModal)
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5873 */;
import Constants from "Constants" /* 11804 */;
import SelfModInappropriateConversationExperiment from "SelfModInappropriateConversationExperiment" /* 11811 */;
import size from "module_2" /* 2 */;

let tmp;
const asyncRequire = tmp(2125);
const TAKEOVER_MODAL_KEY = Constants.TAKEOVER_MODAL_KEY;
const result = size.fileFinishedImporting("modules/self_mod/inappropriate_conversation/takeover_modal/showTakeoverModal.native.tsx");

export function showTakeoverModal(arg0) {
  let channelId;
  let senderId;
  let warningId;
  let warningType;
  ({ warningId, warningType, senderId, channelId } = arg0);
  const obj = SelfModInappropriateConversationExperiment;
  const tmp2 = dependencyMap;
  if (obj.isEligibleForInappropriateConversationWarning({ location: "takeover-modal" })) {
    const obj3 = { warningId, warningType, senderId, channelId };
    const obj2 = ModalActionCreatorsDefault;
    obj2.pushLazy(asyncRequire(18011, tmp2.paths), obj3, TAKEOVER_MODAL_KEY);
  }
}
