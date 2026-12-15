// Module ID: 13942
// Function ID: 13943
// Name: getConjureAppSoundButton
// Dependencies: [1113, 4443, 6890, 13009, 9984, 2]
// Exports: default

// Module 13942 (getConjureAppSoundButton)
import _modDef4443 from "module_4443" /* 4443 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9984 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/conjure/app_channel/native/getConjureAppSoundButton.tsx");

export default function getConjureAppSoundButton(arg0, arg1) {
  let VoiceXIcon;
  let closure_0;
  let closure_1;
  _require = arg0;
  importDefault = arg1;
  const intl = require("intl").intl;
  const string = intl.string;
  const tmp3 = _modDef4443;
  let obj = {
    label: string(arg1 ? tmp3.bd0Ufh : tmp3.dxBzpe),
    IconComponent: VoiceXIcon,
    onPress() {
      const obj = FramesActionCreatorsDefault;
      return obj.setFrameUserMuted(closure_0, !closure_1);
    }
  };
  if (arg1) {
    VoiceXIcon = tmp(6890).VoiceNormalIcon;
  } else {
    VoiceXIcon = tmp(13009).VoiceXIcon;
  }
  return obj;
};
