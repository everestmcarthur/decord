// Module ID: 20726
// Function ID: 20727
// Name: getActionInfo
// Dependencies: [12630, 7044, 6869, 12619, 13565, 20727, 2]
// Exports: getActionInfo

// Module 20726 (getActionInfo)
import Constants from "Constants" /* 12630 */;
import BaseActionInfo from "BaseActionInfo" /* 20727 */;
import size from "module_2" /* 2 */;

const AutomodActionType = Constants.AutomodActionType;
const result = size.fileFinishedImporting("modules/guild_automod/native/getActionInfo.tsx");

export function getActionInfo(actionType, action, triggerType) {
  let CircleXIcon;
  const obj = BaseActionInfo;
  const baseActionInfo = obj.getBaseActionInfo(actionType, action, triggerType);
  let tmp4 = null;
  if (null != baseActionInfo) {
    const obj2 = { icon: CircleXIcon };
    const merged = Object.assign(baseActionInfo);
    if (AutomodActionType.BLOCK_MESSAGE === actionType) {
      CircleXIcon = tmp(7044).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6869).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12619).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13565).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(7044).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
