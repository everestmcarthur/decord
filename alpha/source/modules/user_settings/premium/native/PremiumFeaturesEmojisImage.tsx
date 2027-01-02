// Module ID: 14713
// Function ID: 14714
// Name: PremiumFeaturesEmojisImage
// Dependencies: [19, 21, 14714, 14715, 6122, 7123, 2]
// Exports: PremiumFeaturesEmojisImage

// Module 14713 (PremiumFeaturesEmojisImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef14714 from "module_14714" /* 14714 */;
import _modDef14715 from "module_14715" /* 14715 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef14714 };
obj[1] = obj2;
obj[2] = { uri: _modDef14714 };
({ uri: _modDef14714 });
obj[3] = { uri: _modDef14715 };
let closure_5 = { width: 314, height: 195 };
({ uri: _modDef14715 });
const result = size.fileFinishedImporting("modules/user_settings/premium/native/PremiumFeaturesEmojisImage.tsx");

export function PremiumFeaturesEmojisImage(arg0) {
  let items;
  let obj2;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items, resizeMode };
  FastImageDefault;
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} resizeMode={resizeMode} />;
}
