// Module ID: 14761
// Function ID: 14762
// Name: Tier048Px
// Dependencies: [19, 21, 9442, 14762, 14763, 14764, 5405, 6122, 2]
// Exports: Tier048Px, getTier048PxSource, useTier048PxSource

// Module 14761 (Tier048Px)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5405 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _mod9442 from "module_9442" /* 9442 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function dark() {
  return require("AssetRegistry");
}
function darker() {
  return require("AssetRegistry");
}
function light() {
  return require("AssetRegistry");
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/Tier048Px.tsx");

export function getTier048PxSource(theme) {
  const obj = _mod9442;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useTier048PxSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9442;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function Tier048Px(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9442;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
