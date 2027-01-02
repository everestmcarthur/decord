// Module ID: 20323
// Function ID: 20324
// Name: PendingIllustration
// Dependencies: [19, 21, 7123, 20324, 20325, 20326, 20327, 20328, 20329, 5431, 6122, 9442, 2]
// Exports: PendingIllustration

// Module 20323 (PendingIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9442 from "module_9442" /* 9442 */;
import react from "react" /* 19 */;
import "module_20324";
import "module_20325";
import "module_20326";
import "module_20327";
import "module_20328";
import metadata from "module_20329" /* 20329 */;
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
  const obj3 = _mod9442;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={414.5} height={200} />;
}
