// Module ID: 19846
// Function ID: 19847
// Name: PendingIllustration
// Dependencies: [19, 21, 6956, 19847, 19848, 19849, 19850, 19851, 19852, 5304, 5957, 9243, 2]
// Exports: PendingIllustration

// Module 19846 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5304 */;
import FastImageDefault from "FastImage" /* 5957 */;
import react_native from "react-native" /* 6956 */;
import _mod9243 from "module_9243" /* 9243 */;
import react from "react" /* 19 */;
import "module_19847";
import "module_19848";
import "module_19849";
import "module_19850";
import "module_19851";
import metadata from "module_19852" /* 19852 */;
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
const result = size.fileFinishedImporting("modules/message_request/native/PendingIllustration.tsx");

export function PendingIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9243;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
