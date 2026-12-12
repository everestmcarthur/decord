// Module ID: 20577
// Function ID: 20578
// Name: getActionInfo
// Dependencies: [12546, 6979, 6804, 12535, 13477, 20578, 2]
// Exports: getActionInfo

// Module 20577 (getActionInfo)
import Constants from "Constants" /* 12546 */;
import BaseActionInfo from "BaseActionInfo" /* 20578 */;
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
      CircleXIcon = tmp(6979).CircleXIcon;
    } else if (AutomodActionType.FLAG_TO_CHANNEL === actionType) {
      CircleXIcon = tmp(6804).TextIcon;
    } else if (AutomodActionType.USER_COMMUNICATION_DISABLED === actionType) {
      CircleXIcon = tmp(12535).ClockWarningIcon;
    } else if (AutomodActionType.QUARANTINE_USER === actionType) {
      CircleXIcon = tmp(13477).ChatXIcon;
    }
    if (CircleXIcon == null) {
      CircleXIcon = tmp(6979).CircleXIcon;
    }
    tmp4 = obj2;
  }
  return tmp4;
}
