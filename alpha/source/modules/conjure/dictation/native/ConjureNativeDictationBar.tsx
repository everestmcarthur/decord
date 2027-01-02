// Module ID: 11555
// Function ID: 11556
// Name: ConjureNativeDictationBar
// Dependencies: [32, 19, 17, 11493, 21, 5398, 575, 11556, 5917, 5909, 5919, 11558, 11506, 10853, 1114, 4499, 7046, 2]
// Exports: default

// Module 11555 (ConjureNativeDictationBar)
import nativeDefault from "native" /* 575 */;
import _modDef4499 from "module_4499" /* 4499 */;
import useIsScreenReaderEnabled from "useIsScreenReaderEnabled" /* 5909 */;
import useToken from "useToken" /* 5917 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 11493 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 11506 */;
import WakeLockDefault from "WakeLock" /* 11558 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let size;
let tmp;
const react_native = tmp(5919);
function LiveWaveform(getLevels) {
  let closure_1;
  let waveform;
  getLevels = getLevels.getLevels;
  closure_1 = undefined;
  [waveform, closure_1] = react.useState([]);
  let items = [getLevels];
  const effect = react.useEffect(() => {
    let closure_0;
    const interval = setInterval(() => {
      const arr = closure_0();
      const bound = Math.max(0, arr.length - WAVEFORM_MAX_SAMPLES);
      const substr = arr.slice(bound);
      closure_1_1(substr.map((item, index) => {
        const items = [item, bound + index];
        return items;
      }));
    }, 100);
    return () => clearInterval(closure_0);
  }, items);
  return closure_8(getLevels(11556).ScrollingWaveform, { waveform });
}
function FinishingIcon() {
  let obj2;
  const obj = { size: "small", color: obj2.useToken(nativeDefault.colors.ICON_MUTED) };
  obj2 = useToken;
  return metroImportAll(hasOwnProperty, obj);
}
({ ActivityIndicator: hasOwnProperty, View: metroRequire } = react_native2);
const WAVEFORM_MAX_SAMPLES = VoiceMessageConstants.WAVEFORM_MAX_SAMPLES;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, button: size, waveform: obj3 };
obj2 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
obj3 = { flex: 1, height: nativeDefault.space.PX_24 };
let closure_10 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/dictation/native/ConjureNativeDictationBar.tsx");

export default function ConjureNativeDictationBar(dictation) {
  let CheckmarkLargeIcon;
  let _confirm;
  let cancel;
  let getLevels;
  let intl;
  let intl2;
  let intl3;
  let items;
  let phase;
  ({ phase, getLevels, cancel, confirm: _confirm } = dictation.dictation);
  let tmp = closure_10();
  const ref = react.useRef(null);
  const effect = react.useEffect(() => {
    const obj = useIsScreenReaderEnabled;
    if (obj.getIsScreenReaderEnabled()) {
      const obj2 = { ref };
      const tmpResult = react_native;
      const result = tmpResult.setAccessibilityFocus(obj2);
    }
  }, []);
  let obj = { style: tmp.bar, children: items };
  items = [closure_8(WakeLockDefault, { wakeLockKey: "ConjureDictation" }), , , ];
  let obj2 = { style: tmp.button, IconComponent: ref(10853).XLargeIcon, onPress: cancel, accessibilityLabel: intl.string(_modDef4499.b8I0p0) };
  const tmp10 = ChatInputActionButtonDefault;
  intl = ref(1114).intl;
  items[1] = closure_8(tmp10, obj2);
  const obj3 = { style: tmp.waveform, accessible: true, accessibilityLabel: intl2.string(_modDef4499.C7gsU1), children: closure_8(LiveWaveform, { getLevels }) };
  intl2 = ref(1114).intl;
  items[2] = closure_8(closure_6, obj3);
  const obj4 = { ref, style: tmp.button, IconComponent: CheckmarkLargeIcon, disabled: "finishing" === phase, onPress: _confirm, accessibilityLabel: intl3.string(_modDef4499.N3K0Bb), accessibilityState: { busy: "finishing" === phase, disabled: "finishing" === phase } };
  const tmp12 = ChatInputActionButtonDefault;
  const tmp5 = closure_9;
  const tmp6 = closure_6;
  const tmp7 = closure_8;
  if ("finishing" === phase) {
    CheckmarkLargeIcon = FinishingIcon;
  } else {
    CheckmarkLargeIcon = tmp11(7046).CheckmarkLargeIcon;
  }
  intl3 = tmp11(1114).intl;
  items[3] = tmp7(tmp12, obj4);
  return tmp5(tmp6, obj);
};
