// Module ID: 20537
// Function ID: 20538
// Name: VerifyPhone
// Dependencies: [19, 21, 9243, 20538, 20539, 20540, 5251, 5957, 2]
// Exports: VerifyPhone, getVerifyPhoneSource, useVerifyPhoneSource

// Module 20537 (VerifyPhone)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5251 */;
import FastImageDefault from "FastImage" /* 5957 */;
import _mod9243 from "module_9243" /* 9243 */;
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
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/VerifyPhone.tsx");

export function getVerifyPhoneSource(theme) {
  const obj = _mod9243;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useVerifyPhoneSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9243;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function VerifyPhone(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod9243;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
