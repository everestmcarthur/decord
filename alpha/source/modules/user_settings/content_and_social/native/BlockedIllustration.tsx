// Module ID: 16843
// Function ID: 16844
// Name: BlockedIllustration
// Dependencies: [19, 21, 6956, 16844, 16845, 16846, 16847, 16848, 16849, 5304, 5957, 9243, 2]
// Exports: BlockedIllustration

// Module 16843 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5304 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _mod9243 from "module_9243" /* 9243 */;
import react from "react" /* 19 */;
import "module_16844";
import "module_16845";
import "module_16846";
import "module_16847";
import "module_16848";
import metadata from "module_16849" /* 16849 */;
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
const jsx = Fragment.jsx;
let obj = { dark, darker: dark, light: dark };
const result = size.fileFinishedImporting("modules/user_settings/content_and_social/native/BlockedIllustration.tsx");

export function BlockedIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9243;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
