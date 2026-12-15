// Module ID: 19994
// Function ID: 19995
// Name: PendingIllustration
// Dependencies: [19, 21, 7021, 19995, 19996, 19997, 19998, 19999, 20000, 5367, 6022, 9315, 2]
// Exports: PendingIllustration

// Module 19994 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5367 */;
import FastImageDefault from "FastImage" /* 6022 */;
import react_native from "react-native" /* 7021 */;
import _mod9315 from "module_9315" /* 9315 */;
import react from "react" /* 19 */;
import "module_19995";
import "module_19996";
import "module_19997";
import "module_19998";
import "module_19999";
import metadata from "module_20000" /* 20000 */;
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
  const obj3 = _mod9315;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
