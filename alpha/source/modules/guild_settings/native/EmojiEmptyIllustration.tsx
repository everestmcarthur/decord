// Module ID: 20793
// Function ID: 20794
// Name: EmojiEmptyIllustration
// Dependencies: [19, 1071, 21, 7021, 20794, 20795, 20796, 20797, 20798, 20799, 5367, 6022, 9315, 2]
// Exports: EmojiEmptyIllustration

// Module 20793 (EmojiEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import native from "native" /* 5367 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _mod9315 from "module_9315" /* 9315 */;
import react from "react" /* 19 */;
import "module_20794";
import "module_20795";
import "module_20796";
import "module_20797";
import "module_20798";
import metadata from "module_20799" /* 20799 */;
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
const result = size.fileFinishedImporting("modules/guild_settings/native/EmojiEmptyIllustration.tsx");

export function EmojiEmptyIllustration(arg0) {
  let num;
  let num2;
  let tmpResult;
  obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = { source: tmpResult.getIllustrationSource(theme, obj), width: num, height: num2 };
  const tmp5 = FastImageDefault;
  const merged = Object.assign(arg0);
  num = 181;
  const tmp4 = jsx;
  tmpResult = _mod9315;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num = 272;
  }
  num2 = 141;
  if (theme === ThemeTypes.DARK || theme === ThemeTypes.ONYX) {
    num2 = 212;
  }
  return tmp4(tmp5, obj2);
}
