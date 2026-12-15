// Module ID: 16942
// Function ID: 16943
// Name: BlockedIllustration
// Dependencies: [19, 21, 7021, 16943, 16944, 16945, 16946, 16947, 16948, 5367, 6022, 9315, 2]
// Exports: BlockedIllustration

// Module 16942 (BlockedIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5367 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _mod9315 from "module_9315" /* 9315 */;
import react from "react" /* 19 */;
import "module_16943";
import "module_16944";
import "module_16945";
import "module_16946";
import "module_16947";
import metadata from "module_16948" /* 16948 */;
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
  const obj3 = _mod9315;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={433} height={231.5} />;
}
