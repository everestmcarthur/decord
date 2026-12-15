// Module ID: 15828
// Function ID: 15829
// Name: getPinotReadyAction
// Dependencies: [11879, 2]
// Exports: getPinotReadyAction

// Module 15828 (getPinotReadyAction)
import PinotMemberSettingStore from "PinotMemberSettingStore" /* 11879 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/pinot/getPinotReadyAction.tsx");

export function getPinotReadyAction(swp_message_promotion_locked) {
  let prop;
  let flag = swp_message_promotion_locked.swp_message_promotion_locked;
  if (flag == null) {
    flag = true;
  }
  const obj = { type: "PINOT_MEMBER_SETTING_STATE", locked: flag, defaultOptedOut: prop };
  prop = swp_message_promotion_locked.swp_message_promotion_default_opted_out;
  if (prop == null) {
    prop = null;
  }
  return obj;
}
