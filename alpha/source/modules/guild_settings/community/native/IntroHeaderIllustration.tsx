// Module ID: 20785
// Function ID: 20786
// Name: IntroHeaderIllustration
// Dependencies: [19, 1071, 21, 6956, 20786, 20787, 20788, 20789, 20790, 20791, 5304, 5957, 9243, 2]
// Exports: IntroHeaderIllustration

// Module 20785 (IntroHeaderIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5304 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _mod9243 from "module_9243" /* 9243 */;
import react from "react" /* 19 */;
import "module_20786";
import "module_20787";
import "module_20788";
import "module_20789";
import "module_20790";
import metadata from "module_20791" /* 20791 */;
import size from "module_2" /* 2 */;

const dark = () => {
  const obj2 = { 1: null, 2: null, 3: { uri: metadata } };
  const obj3 = { uri: metadata };
  obj2[1] = obj3;
  const obj4 = { uri: metadata };
  obj2[3] = obj4;
  obj = react_native;
  return obj.getAssetSource(obj2);
};
const ThemeTypes = Constants.ThemeTypes;
const jsx = Fragment.jsx;
let obj = { dark, darker: dark, light: dark };
const result = size.fileFinishedImporting("modules/guild_settings/community/native/IntroHeaderIllustration.tsx");

export function IntroHeaderIllustration(arg0) {
  let num;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: 375, height: num };
  const tmp3 = theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX;
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 212;
  const tmp4 = jsx;
  tmpResult = _mod9243;
  if (tmp3) {
    num = 180;
  }
  return tmp4(tmp5, obj2);
}
