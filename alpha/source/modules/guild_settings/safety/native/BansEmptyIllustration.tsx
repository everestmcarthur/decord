// Module ID: 21256
// Function ID: 21257
// Name: BansEmptyIllustration
// Dependencies: [19, 1071, 21, 7123, 21257, 21258, 21259, 21260, 21261, 21262, 5431, 6122, 9442, 2]
// Exports: BansEmptyIllustration

// Module 21256 (BansEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9442 from "module_9442" /* 9442 */;
import react from "react" /* 19 */;
import "module_21257";
import "module_21258";
import "module_21259";
import "module_21260";
import "module_21261";
import metadata from "module_21262" /* 21262 */;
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
const result = size.fileFinishedImporting("modules/guild_settings/safety/native/BansEmptyIllustration.tsx");

export function BansEmptyIllustration(arg0) {
  let num;
  let num2;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: num, height: num2 };
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 250;
  const tmp4 = jsx;
  tmpResult = _mod9442;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 256;
  }
  num2 = 200;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  return tmp4(tmp5, obj2);
}
