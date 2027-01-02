// Module ID: 18300
// Function ID: 18301
// Name: SupportSetting
// Dependencies: [12550, 1114, 10665, 18301, 2]

// Module 18300 (SupportSetting)
import intl2 from "intl" /* 1114 */;
import CircleQuestionIcon from "CircleQuestionIcon" /* 10665 */;
import SupportUtils from "SupportUtils" /* 18301 */;
import SettingBuilders from "SettingBuilders" /* 12550 */;
import size from "module_2" /* 2 */;

const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["Yl/Riu"]);
  },
  parent: null,
  IconComponent: CircleQuestionIcon.CircleQuestionIcon,
  onPress: SupportUtils.emailSupport,
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SupportSetting.tsx");

export default pressable;
