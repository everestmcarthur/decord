// Module ID: 20277
// Function ID: 20278
// Name: WebhookEmptyIllustration
// Dependencies: [19, 21, 7123, 20278, 20279, 20280, 20281, 20282, 20283, 5431, 6122, 9442, 2]
// Exports: WebhookEmptyIllustration

// Module 20277 (WebhookEmptyIllustration)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 5431 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _mod9442 from "module_9442" /* 9442 */;
import react from "react" /* 19 */;
import "module_20278";
import "module_20279";
import "module_20280";
import "module_20281";
import "module_20282";
import metadata from "module_20283" /* 20283 */;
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
const result = size.fileFinishedImporting("modules/integration_settings/native/WebhookEmptyIllustration.tsx");

export function WebhookEmptyIllustration(arg0) {
  obj = native;
  const theme = obj.useThemeContext().theme;
  FastImageDefault;
  const merged = Object.assign(arg0);
  const obj3 = _mod9442;
  return <tmp source={obj3.getIllustrationSource(theme, obj)} width={292} height={182} />;
}
